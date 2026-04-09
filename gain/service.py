from __future__ import annotations

from pathlib import Path
from typing import Any

import numpy as np

from gain.heuristics import category_from_score, evaluate_heuristic
from gain.modeling import BUNDLE_VERSION, train_and_evaluate
from gain.synthetic import OPTIMAL_SET_RANGES, encode_feature_rows

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_MODEL_PATH = ROOT_DIR / "artifacts" / "gain_model.joblib"


DEFAULT_INPUT = {
    "muscle_group": "chest",
    "weekly_sets": 14,
    "reps_per_set": 10,
    "avg_rep_range": 10.0,
    "frequency_per_week": 2,
    "avg_rpe": 8.0,
    "exercise_type": "mixed",
    "rest_time_seconds": 105.0,
    "body_weight": 82.0,
    "training_age_years": 3.0,
    "sleep_hours": 7.8,
    "calorie_state": "maintenance",
    "protein_g_per_kg": 1.8,
}


class GainService:
    def __init__(self) -> None:
        self.bundle: dict[str, Any] | None = None
        self.metrics: dict[str, Any] | None = None

    def ensure_ready(self) -> None:
        if self._bundle_is_current(self.bundle):
            return

        if DEFAULT_MODEL_PATH.exists():
            import joblib

            loaded_bundle = joblib.load(DEFAULT_MODEL_PATH)
            if self._bundle_is_current(loaded_bundle):
                self.bundle = loaded_bundle
                return

        self.metrics, artifacts = train_and_evaluate()
        import joblib

        self.bundle = joblib.load(artifacts.model_path)

    def reload_bundle(self) -> None:
        self.bundle = None
        self.ensure_ready()

    def predict(self, payload: dict[str, Any]) -> dict[str, Any]:
        self.ensure_ready()
        if self.bundle is None:
            raise RuntimeError("Model bundle is not available.")

        features = {**DEFAULT_INPUT, **payload}
        encoded = encode_feature_rows([features])
        model = self.bundle["model"]
        raw_score = float(model.predict(encoded.matrix)[0])
        hypertrophy_score = round(float(np.clip(raw_score, 0.0, 100.0)), 1)
        category = category_from_score(hypertrophy_score)

        heuristic = evaluate_heuristic(features)
        optimal_low, optimal_high = OPTIMAL_SET_RANGES[features["muscle_group"]]
        volume_position = self._volume_position(features["weekly_sets"], optimal_low, optimal_high)

        recommendation = {
            "hypertrophy_score": hypertrophy_score,
            "growth_category": category,
            "score_context": {
                "predicted_percentile": round(self._score_percentile(hypertrophy_score), 1),
                "heuristic_gap": round(hypertrophy_score - heuristic.score, 1),
                "recovery_index": round(self._recovery_index(features), 1),
            },
            "suggested_volume_range": [optimal_low, optimal_high],
            "volume_position": volume_position,
            "warnings": heuristic.warnings,
            "suggestions": heuristic.suggestions,
            "heuristic_baseline": {
                "score": heuristic.score,
                "category": heuristic.category,
            },
            "model_name": self.bundle["model_name"],
            "graphs": {
                "readiness_profile": self._readiness_profile(features),
                "score_comparison": {
                    "labels": ["ML score", "Heuristic baseline"],
                    "values": [hypertrophy_score, heuristic.score],
                },
            },
        }
        return recommendation

    def slider_projection(self, payload: dict[str, Any], min_sets: int = 4, max_sets: int = 30) -> dict[str, Any]:
        projections = []
        for weekly_sets in range(min_sets, max_sets + 1):
            projected = self.predict({**payload, "weekly_sets": weekly_sets})
            projections.append(
                {
                    "weekly_sets": weekly_sets,
                    "hypertrophy_score": projected["hypertrophy_score"],
                    "growth_category": projected["growth_category"],
                }
            )
        return {"points": projections}

    def _bundle_is_current(self, bundle: dict[str, Any] | None) -> bool:
        return bool(
            bundle
            and bundle.get("task_type") == "regression"
            and bundle.get("bundle_version") == BUNDLE_VERSION
            and bundle.get("model") is not None
        )

    def _score_percentile(self, score: float) -> float:
        if self.bundle is None:
            return 50.0
        samples = np.asarray(self.bundle.get("score_samples_sorted", []), dtype=float)
        if samples.size == 0:
            return 50.0
        rank = float(np.searchsorted(samples, score, side="right"))
        return np.clip((rank / samples.size) * 100.0, 0.0, 100.0)

    @staticmethod
    def _recovery_index(features: dict[str, Any]) -> float:
        sleep_component = np.clip((features["sleep_hours"] - 5.0) / 4.0, 0.0, 1.0)
        protein_component = np.clip((features["protein_g_per_kg"] - 0.8) / 1.4, 0.0, 1.0)
        effort_component = 1.0 - np.clip(abs(features["avg_rpe"] - 8.2) / 2.2, 0.0, 1.0)
        return float((sleep_component * 0.4 + protein_component * 0.35 + effort_component * 0.25) * 100.0)

    @staticmethod
    def _readiness_profile(features: dict[str, Any]) -> dict[str, list[Any]]:
        optimal_low, optimal_high = OPTIMAL_SET_RANGES[features["muscle_group"]]
        optimal_center = (optimal_low + optimal_high) / 2

        volume_alignment = 1.0 - min(abs(features["weekly_sets"] - optimal_center) / 14.0, 1.0)
        frequency_support = 1.0 - min(abs(features["frequency_per_week"] - 2.3) / 2.2, 1.0)
        intensity_quality = 1.0 - min(abs(features["avg_rpe"] - 8.2) / 2.2, 1.0)
        recovery_quality = (
            np.clip((features["sleep_hours"] - 5.0) / 4.0, 0.0, 1.0) * 0.65
            + (1.0 - min(abs(features["rest_time_seconds"] - 110.0) / 120.0, 1.0)) * 0.35
        )
        nutrition_support = (
            np.clip((features["protein_g_per_kg"] - 0.8) / 1.4, 0.0, 1.0) * 0.7
            + {"deficit": 0.35, "maintenance": 0.7, "surplus": 1.0}[features["calorie_state"]] * 0.3
        )

        values = [
            round(float(volume_alignment * 100.0), 1),
            round(float(frequency_support * 100.0), 1),
            round(float(intensity_quality * 100.0), 1),
            round(float(recovery_quality * 100.0), 1),
            round(float(nutrition_support * 100.0), 1),
        ]
        return {
            "labels": ["Volume", "Frequency", "Intensity", "Recovery", "Nutrition"],
            "values": values,
        }

    @staticmethod
    def _volume_position(weekly_sets: int, low: int, high: int) -> str:
        if weekly_sets < low:
            return "below_optimal"
        if weekly_sets > high:
            return "above_optimal"
        return "within_optimal"


service = GainService()

from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, Iterable, Tuple

import numpy as np

MUSCLE_GROUPS = [
    "chest",
    "back",
    "legs",
    "shoulders",
    "biceps",
    "triceps",
]

CALORIE_STATES = ["deficit", "maintenance", "surplus"]
EXERCISE_TYPES = ["compound", "isolation", "mixed"]


@dataclass(frozen=True)
class EncodedFeatures:
    names: Tuple[str, ...]
    matrix: np.ndarray


FEATURE_ORDER = (
    "weekly_sets",
    "reps_per_set",
    "avg_rep_range",
    "frequency_per_week",
    "avg_rpe",
    "rest_time_seconds",
    "body_weight",
    "training_age_years",
    "sleep_hours",
    "protein_g_per_kg",
    "muscle_group_chest",
    "muscle_group_back",
    "muscle_group_legs",
    "muscle_group_shoulders",
    "muscle_group_biceps",
    "muscle_group_triceps",
    "exercise_type_compound",
    "exercise_type_isolation",
    "exercise_type_mixed",
    "calorie_state_deficit",
    "calorie_state_maintenance",
    "calorie_state_surplus",
)


OPTIMAL_SET_RANGES: Dict[str, Tuple[int, int]] = {
    "chest": (12, 20),
    "back": (14, 22),
    "legs": (12, 20),
    "shoulders": (10, 18),
    "biceps": (8, 16),
    "triceps": (8, 16),
}


def clamp(value: np.ndarray | float, low: float, high: float) -> np.ndarray | float:
    return np.minimum(np.maximum(value, low), high)


def encode_feature_rows(rows: Iterable[dict]) -> EncodedFeatures:
    encoded_rows = []
    for row in rows:
        encoded_rows.append(
            [
                float(row["weekly_sets"]),
                float(row["reps_per_set"]),
                float(row["avg_rep_range"]),
                float(row["frequency_per_week"]),
                float(row["avg_rpe"]),
                float(row["rest_time_seconds"]),
                float(row["body_weight"]),
                float(row["training_age_years"]),
                float(row["sleep_hours"]),
                float(row["protein_g_per_kg"]),
                1.0 if row["muscle_group"] == "chest" else 0.0,
                1.0 if row["muscle_group"] == "back" else 0.0,
                1.0 if row["muscle_group"] == "legs" else 0.0,
                1.0 if row["muscle_group"] == "shoulders" else 0.0,
                1.0 if row["muscle_group"] == "biceps" else 0.0,
                1.0 if row["muscle_group"] == "triceps" else 0.0,
                1.0 if row["exercise_type"] == "compound" else 0.0,
                1.0 if row["exercise_type"] == "isolation" else 0.0,
                1.0 if row["exercise_type"] == "mixed" else 0.0,
                1.0 if row["calorie_state"] == "deficit" else 0.0,
                1.0 if row["calorie_state"] == "maintenance" else 0.0,
                1.0 if row["calorie_state"] == "surplus" else 0.0,
            ]
        )
    return EncodedFeatures(names=FEATURE_ORDER, matrix=np.array(encoded_rows, dtype=float))


def synthetic_hypertrophy_score(row: dict, rng: np.random.Generator) -> float:
    optimal_low, optimal_high = OPTIMAL_SET_RANGES[row["muscle_group"]]
    optimal_center = (optimal_low + optimal_high) / 2

    volume_penalty = ((row["weekly_sets"] - optimal_center) ** 2) / 5.5
    frequency_bonus = 8.0 - ((row["frequency_per_week"] - 2.3) ** 2) * 4.0
    reps_bonus = 8.5 - ((row["avg_rep_range"] - 10.0) ** 2) * 0.5
    intensity_bonus = 10.0 - ((row["avg_rpe"] - 8.2) ** 2) * 3.5
    rest_bonus = 6.5 - ((row["rest_time_seconds"] - 110.0) ** 2) / 1800.0
    sleep_bonus = 8.0 - ((row["sleep_hours"] - 8.0) ** 2) * 3.5
    protein_bonus = 8.0 - ((row["protein_g_per_kg"] - 1.9) ** 2) * 8.0

    calorie_bonus_map = {"deficit": -8.0, "maintenance": 1.5, "surplus": 6.0}
    exercise_bonus_map = {"compound": 4.0, "isolation": 2.0, "mixed": 5.0}

    novice_response = 6.0 if row["training_age_years"] < 1.5 else 0.0
    intermediate_response = 2.0 if 1.5 <= row["training_age_years"] < 4.0 else 0.0
    advanced_penalty = -4.0 if row["training_age_years"] >= 8.0 else 0.0
    junk_volume_penalty = max(row["weekly_sets"] - (optimal_high + 4), 0) * 2.8
    undertraining_penalty = max(optimal_low - row["weekly_sets"], 0) * 2.2
    recovery_interaction = (
        (row["sleep_hours"] - 7.0) * 1.8 + (row["protein_g_per_kg"] - 1.6) * 8.0
    )
    overload_synergy = max(0.0, row["weekly_sets"] - 10.0) * max(0.0, row["frequency_per_week"] - 1.0) * 0.35

    latent_noise = rng.normal(0.0, 4.0)

    latent_score = (
        54.0
        - volume_penalty
        + frequency_bonus
        + reps_bonus
        + intensity_bonus
        + rest_bonus
        + sleep_bonus
        + protein_bonus
        + calorie_bonus_map[row["calorie_state"]]
        + exercise_bonus_map[row["exercise_type"]]
        + novice_response
        + intermediate_response
        + advanced_penalty
        - junk_volume_penalty
        - undertraining_penalty
        + recovery_interaction
        + overload_synergy
        + latent_noise
    )

    squashed_score = 100.0 / (1.0 + np.exp(-(latent_score - 58.0) / 11.5))
    finishing_noise = rng.normal(0.0, 1.6)
    return float(clamp(squashed_score + finishing_noise, 1.0, 99.0))


def score_to_category(score: float) -> str:
    if score < 45:
        return "Low"
    if score < 72:
        return "Moderate"
    return "High"


def generate_synthetic_dataset(samples: int = 2400, seed: int = 42) -> list[dict]:
    rng = np.random.default_rng(seed)
    rows: list[dict] = []

    for _ in range(samples):
        muscle_group = rng.choice(MUSCLE_GROUPS)
        exercise_type = rng.choice(EXERCISE_TYPES, p=[0.38, 0.18, 0.44])
        calorie_state = rng.choice(CALORIE_STATES, p=[0.18, 0.44, 0.38])
        frequency = int(rng.integers(1, 5))
        reps_per_set = int(rng.integers(5, 21))
        avg_rep_range = float(reps_per_set + rng.normal(0, 1.25))
        weekly_sets = int(rng.integers(4, 31))
        avg_rpe = float(clamp(rng.normal(7.9, 1.1), 5.5, 10.0))
        rest_time_seconds = float(clamp(rng.normal(105, 38), 45, 240))
        training_age_years = float(clamp(rng.gamma(2.2, 1.8), 0.0, 15.0))
        body_weight = float(clamp(rng.normal(81, 13), 50, 140))
        sleep_hours = float(clamp(rng.normal(7.2, 1.0), 4.5, 9.5))
        protein_g_per_kg = float(clamp(rng.normal(1.75, 0.35), 0.7, 3.0))

        row = {
            "muscle_group": muscle_group,
            "weekly_sets": weekly_sets,
            "reps_per_set": reps_per_set,
            "avg_rep_range": round(avg_rep_range, 1),
            "frequency_per_week": frequency,
            "avg_rpe": round(avg_rpe, 1),
            "exercise_type": exercise_type,
            "rest_time_seconds": round(rest_time_seconds, 1),
            "body_weight": round(body_weight, 1),
            "training_age_years": round(training_age_years, 1),
            "sleep_hours": round(sleep_hours, 1),
            "calorie_state": calorie_state,
            "protein_g_per_kg": round(protein_g_per_kg, 2),
        }
        score = synthetic_hypertrophy_score(row, rng)
        row["hypertrophy_score"] = round(score, 1)
        row["growth_category"] = score_to_category(score)
        rows.append(row)

    return rows

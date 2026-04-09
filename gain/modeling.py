from __future__ import annotations

from dataclasses import dataclass
import json
from pathlib import Path
from typing import Any

import joblib
import matplotlib.pyplot as plt
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.inspection import permutation_importance
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPRegressor
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

from gain.heuristics import heuristic_score
from gain.synthetic import FEATURE_ORDER, encode_feature_rows, generate_synthetic_dataset

ROOT_DIR = Path(__file__).resolve().parent.parent
ARTIFACTS_DIR = ROOT_DIR / "artifacts"
OUTPUTS_DIR = ROOT_DIR / "outputs"
BUNDLE_VERSION = 4

MODEL_CONFIGS = {
    "linear_regression": make_pipeline(StandardScaler(), LinearRegression()),
    "random_forest": RandomForestRegressor(
        n_estimators=400,
        random_state=42,
        min_samples_leaf=2,
        n_jobs=1,
    ),
    "gradient_boosting": GradientBoostingRegressor(random_state=42),
    "neural_network": make_pipeline(
        StandardScaler(),
        MLPRegressor(
            hidden_layer_sizes=(192, 96, 48),
            activation="relu",
            solver="adam",
            alpha=1e-3,
            learning_rate_init=1e-3,
            max_iter=400,
            early_stopping=True,
            validation_fraction=0.15,
            n_iter_no_change=30,
            random_state=42,
        ),
    ),
}


@dataclass(frozen=True)
class TrainingArtifacts:
    dataset_path: Path
    metrics_path: Path
    chart_path: Path
    model_path: Path


def _write_dataset_csv(rows: list[dict], path: Path) -> None:
    import csv

    fieldnames = list(rows[0].keys())
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def _score_summary(scores: np.ndarray) -> dict[str, float]:
    return {
        "min": round(float(np.min(scores)), 2),
        "max": round(float(np.max(scores)), 2),
        "mean": round(float(np.mean(scores)), 2),
        "std": round(float(np.std(scores)), 2),
        "p25": round(float(np.percentile(scores, 25)), 2),
        "p50": round(float(np.percentile(scores, 50)), 2),
        "p75": round(float(np.percentile(scores, 75)), 2),
    }


def _regression_metrics(actual: np.ndarray, predicted: np.ndarray) -> dict[str, float]:
    return {
        "mae": round(float(mean_absolute_error(actual, predicted)), 4),
        "rmse": round(float(mean_squared_error(actual, predicted) ** 0.5), 4),
        "r2": round(float(r2_score(actual, predicted)), 4),
    }


def _plot_model_comparison(metrics: dict[str, Any], path: Path) -> None:
    labels = metrics["graphs"]["model_metrics"]["labels"]
    rmse_values = metrics["graphs"]["model_metrics"]["rmse"]
    mae_values = metrics["graphs"]["model_metrics"]["mae"]

    x = np.arange(len(labels))
    width = 0.34

    plt.figure(figsize=(10, 5.4))
    plt.bar(x - width / 2, rmse_values, width=width, color="#38bdf8", label="RMSE")
    plt.bar(x + width / 2, mae_values, width=width, color="#0ea5e9", label="MAE")
    plt.xticks(x, [label.replace("_", " ") for label in labels], rotation=15, ha="right")
    plt.ylabel("Lower is better")
    plt.title("gAIn regression model error comparison")
    plt.legend()
    plt.tight_layout()
    plt.savefig(path, dpi=160)
    plt.close()


def _unwrap_estimator(model: Any) -> Any:
    if hasattr(model, "steps"):
        return model.steps[-1][1]
    return model


def _extract_feature_importance(
    model: Any,
    feature_names: tuple[str, ...],
    X_reference: np.ndarray | None = None,
    y_reference: np.ndarray | None = None,
    top_n: int = 10,
) -> dict[str, list[Any]]:
    estimator = _unwrap_estimator(model)

    raw_values: np.ndarray | None = None
    method = "uniform_fallback"

    if X_reference is not None and y_reference is not None:
        try:
            permutation = permutation_importance(
                model,
                X_reference,
                y_reference,
                n_repeats=12,
                random_state=42,
                scoring="neg_mean_squared_error",
            )
            raw_values = np.abs(np.asarray(permutation.importances_mean, dtype=float))
            method = "permutation_importance"
        except Exception:
            raw_values = None

    if raw_values is None:
        if hasattr(estimator, "feature_importances_"):
            raw_values = np.asarray(estimator.feature_importances_, dtype=float)
            method = "tree_feature_importance"
        elif hasattr(estimator, "coef_"):
            raw_values = np.abs(np.ravel(estimator.coef_)).astype(float)
            method = "linear_coefficients"
        else:
            raw_values = np.ones(len(feature_names), dtype=float)

    raw_values = np.maximum(raw_values, 0.0)
    if float(np.sum(raw_values)) == 0.0:
        normalized = np.full(len(raw_values), 1.0 / len(raw_values))
    else:
        normalized = raw_values / float(np.sum(raw_values))

    ranked_indices = np.argsort(normalized)[::-1][:top_n]
    return {
        "labels": [feature_names[index] for index in ranked_indices],
        "values": [round(float(normalized[index] * 100.0), 2) for index in ranked_indices],
        "method": method,
    }


def _sample_scatter_points(
    actual: np.ndarray,
    predicted: np.ndarray,
    heuristic: np.ndarray,
    sample_size: int,
    seed: int,
) -> dict[str, list[float]]:
    rng = np.random.default_rng(seed)
    chosen = np.sort(rng.choice(len(actual), size=min(sample_size, len(actual)), replace=False))
    return {
        "actual": [round(float(actual[index]), 1) for index in chosen],
        "predicted": [round(float(predicted[index]), 1) for index in chosen],
        "heuristic": [round(float(heuristic[index]), 1) for index in chosen],
    }


def _histogram(scores: np.ndarray, bins: int = 14) -> dict[str, list[float]]:
    counts, edges = np.histogram(scores, bins=bins, range=(0, 100))
    centers = (edges[:-1] + edges[1:]) / 2
    return {
        "bins": [round(float(value), 1) for value in centers],
        "counts": [int(value) for value in counts],
    }


def _extract_model_details(model: Any) -> dict[str, Any]:
    estimator = _unwrap_estimator(model)
    details: dict[str, Any] = {
        "estimator_class": estimator.__class__.__name__,
    }

    if isinstance(estimator, LinearRegression):
        details["family"] = "linear_model"
    elif isinstance(estimator, RandomForestRegressor):
        details["family"] = "tree_ensemble"
        details["trees"] = int(estimator.n_estimators)
        details["min_samples_leaf"] = int(estimator.min_samples_leaf)
    elif isinstance(estimator, GradientBoostingRegressor):
        details["family"] = "boosted_trees"
        details["estimators"] = int(estimator.n_estimators)
        details["learning_rate"] = float(estimator.learning_rate)
    elif isinstance(estimator, MLPRegressor):
        details["family"] = "feed_forward_neural_network"
        details["hidden_layers"] = [int(width) for width in estimator.hidden_layer_sizes]
        details["activation"] = estimator.activation
        details["epochs"] = int(estimator.n_iter_)
        details["final_training_loss"] = round(float(estimator.loss_), 6)
        details["best_validation_r2"] = round(float(getattr(estimator, "best_validation_score_", 0.0)), 6)
    else:
        details["family"] = "other"

    return details


def _neural_network_training_curve(model: Any) -> dict[str, list[float]] | None:
    estimator = _unwrap_estimator(model)
    if not isinstance(estimator, MLPRegressor) or not getattr(estimator, "loss_curve_", None):
        return None

    return {
        "epochs": list(range(1, len(estimator.loss_curve_) + 1)),
        "loss": [round(float(value), 6) for value in estimator.loss_curve_],
    }


def train_and_evaluate(seed: int = 42, samples: int = 2400) -> tuple[dict[str, Any], TrainingArtifacts]:
    ARTIFACTS_DIR.mkdir(exist_ok=True)
    OUTPUTS_DIR.mkdir(exist_ok=True)

    rows = generate_synthetic_dataset(samples=samples, seed=seed)
    dataset_path = ARTIFACTS_DIR / "synthetic_training_data.csv"
    _write_dataset_csv(rows, dataset_path)

    encoded = encode_feature_rows(rows)
    X = encoded.matrix
    y = np.array([float(row["hypertrophy_score"]) for row in rows], dtype=float)

    indices = np.arange(len(rows))
    X_train, X_test, y_train, y_test, _, test_idx = train_test_split(
        X,
        y,
        indices,
        test_size=0.25,
        random_state=seed,
    )

    model_results: dict[str, Any] = {}
    model_details: dict[str, Any] = {}
    trained_models: dict[str, Any] = {}
    test_predictions: dict[str, np.ndarray] = {}

    for model_name, model in MODEL_CONFIGS.items():
        fitted = model.fit(X_train, y_train)
        predictions = np.clip(np.asarray(fitted.predict(X_test), dtype=float), 0.0, 100.0)
        model_results[model_name] = _regression_metrics(y_test, predictions)
        model_details[model_name] = _extract_model_details(fitted)
        trained_models[model_name] = fitted
        test_predictions[model_name] = predictions

    heuristic_predictions = np.array(
        [heuristic_score(rows[int(index)]) for index in test_idx],
        dtype=float,
    )
    heuristic_metrics = _regression_metrics(y_test, heuristic_predictions)

    best_model_name = min(
        model_results,
        key=lambda name: (model_results[name]["rmse"], -model_results[name]["r2"]),
    )
    best_model = trained_models[best_model_name]

    metrics = {
        "task_type": "regression",
        "bundle_version": BUNDLE_VERSION,
        "samples": samples,
        "seed": seed,
        "best_model": best_model_name,
        "target_summary": _score_summary(y),
        "models": model_results,
        "model_details": model_details,
        "heuristic_baseline": heuristic_metrics,
        "graphs": {
            "model_metrics": {
                "labels": [*MODEL_CONFIGS.keys(), "heuristic_baseline"],
                "rmse": [model_results[name]["rmse"] for name in MODEL_CONFIGS] + [heuristic_metrics["rmse"]],
                "mae": [model_results[name]["mae"] for name in MODEL_CONFIGS] + [heuristic_metrics["mae"]],
                "r2": [model_results[name]["r2"] for name in MODEL_CONFIGS] + [heuristic_metrics["r2"]],
            },
            "prediction_scatter": _sample_scatter_points(
                y_test,
                test_predictions[best_model_name],
                heuristic_predictions,
                sample_size=180,
                seed=seed,
            ),
            "score_distribution": _histogram(y),
            "feature_importance": _extract_feature_importance(
                best_model,
                FEATURE_ORDER,
                X_reference=X_test,
                y_reference=y_test,
            ),
            "neural_network_training": _neural_network_training_curve(trained_models["neural_network"]),
        },
    }

    bundle = {
        "task_type": "regression",
        "bundle_version": BUNDLE_VERSION,
        "model_name": best_model_name,
        "model": best_model,
        "feature_order": FEATURE_ORDER,
        "seed": seed,
        "samples": samples,
        "score_samples_sorted": np.sort(y).tolist(),
        "target_summary": metrics["target_summary"],
        "model_details": model_details.get(best_model_name, {}),
    }

    model_path = ARTIFACTS_DIR / "gain_model.joblib"
    joblib.dump(bundle, model_path)

    metrics_path = OUTPUTS_DIR / "model_metrics.json"
    metrics_path.write_text(json.dumps(metrics, indent=2), encoding="utf-8")

    chart_path = OUTPUTS_DIR / "model_error_comparison.png"
    _plot_model_comparison(metrics, chart_path)

    return metrics, TrainingArtifacts(
        dataset_path=dataset_path,
        metrics_path=metrics_path,
        chart_path=chart_path,
        model_path=model_path,
    )


def load_bundle(model_path: Path | None = None) -> dict[str, Any]:
    target_path = model_path or (ARTIFACTS_DIR / "gain_model.joblib")
    return joblib.load(target_path)

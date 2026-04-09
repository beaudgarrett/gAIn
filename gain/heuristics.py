from __future__ import annotations

from dataclasses import dataclass

from gain.synthetic import OPTIMAL_SET_RANGES


@dataclass(frozen=True)
class HeuristicResult:
    score: float
    category: str
    suggested_volume_range: tuple[int, int]
    warnings: list[str]
    suggestions: list[str]


CATEGORY_THRESHOLDS = (
    (45.0, "Low"),
    (72.0, "Moderate"),
)


def category_from_score(score: float) -> str:
    for threshold, category in CATEGORY_THRESHOLDS:
        if score < threshold:
            return category
    return "High"


def heuristic_score(features: dict) -> float:
    optimal_low, optimal_high = OPTIMAL_SET_RANGES[features["muscle_group"]]
    score = 50.0

    if features["weekly_sets"] < optimal_low:
        score -= (optimal_low - features["weekly_sets"]) * 2.8
    elif features["weekly_sets"] > optimal_high:
        score -= (features["weekly_sets"] - optimal_high) * 2.5
    else:
        score += 16.0

    if features["frequency_per_week"] == 2:
        score += 10.0
    elif features["frequency_per_week"] == 3:
        score += 8.0
    elif features["frequency_per_week"] == 1:
        score -= 8.0
    else:
        score -= 3.0

    if 6 <= features["avg_rep_range"] <= 15:
        score += 8.0
    else:
        score -= 6.0

    if 7.0 <= features["avg_rpe"] <= 9.0:
        score += 7.0
    else:
        score -= 5.0

    if features["sleep_hours"] >= 7.5:
        score += 6.0
    elif features["sleep_hours"] < 6.0:
        score -= 10.0

    if features["protein_g_per_kg"] >= 1.6:
        score += 6.0
    else:
        score -= 8.0

    if features["calorie_state"] == "surplus":
        score += 6.0
    elif features["calorie_state"] == "deficit":
        score -= 8.0

    return max(0.0, min(100.0, round(score, 1)))


def suggestions_and_warnings(features: dict) -> tuple[list[str], list[str]]:
    optimal_low, optimal_high = OPTIMAL_SET_RANGES[features["muscle_group"]]
    warnings: list[str] = []
    suggestions: list[str] = []

    if features["weekly_sets"] < optimal_low:
        warnings.append("Undertraining risk: weekly volume is below the likely growth range.")
        suggestions.append(f"Increase weekly sets toward {optimal_low}-{optimal_high} for this muscle group.")
    elif features["weekly_sets"] > optimal_high + 3:
        warnings.append("Junk volume risk: weekly sets may be high enough to reduce recoverable stimulus.")
        suggestions.append(f"Reduce weekly sets closer to the {optimal_low}-{optimal_high} sweet spot.")
    else:
        suggestions.append("Weekly volume sits in a productive range for hypertrophy.")

    if features["frequency_per_week"] < 2:
        warnings.append("Frequency may be too low to distribute quality volume effectively.")
        suggestions.append("Consider training the muscle group at least twice per week.")
    elif features["frequency_per_week"] > 3:
        warnings.append("High frequency only works if recovery stays high.")
        suggestions.append("Monitor fatigue and keep session quality high across the week.")
    else:
        suggestions.append("Frequency appears supportive for repeated hypertrophy stimulus.")

    if features["avg_rpe"] < 7.0:
        warnings.append("Intensity may be too low to recruit enough high-threshold motor units.")
        suggestions.append("Push working sets closer to 1-3 reps in reserve.")
    elif features["avg_rpe"] > 9.2:
        warnings.append("Intensity may be too high to sustain enough quality weekly volume.")
        suggestions.append("Slightly lower effort to maintain recoverable weekly training dose.")
    else:
        suggestions.append("Intensity looks appropriate for muscle growth work.")

    if features["sleep_hours"] < 7.0:
        warnings.append("Recovery warning: limited sleep can blunt hypertrophy adaptation.")
        suggestions.append("Raise sleep duration toward 7.5-9 hours if possible.")

    if features["protein_g_per_kg"] < 1.6:
        warnings.append("Protein intake may be too low to maximize growth response.")
        suggestions.append("Aim for at least 1.6 g/kg protein intake.")

    if not warnings:
        warnings.append("No major red flags detected in the current setup.")

    return suggestions, warnings


def evaluate_heuristic(features: dict) -> HeuristicResult:
    score = heuristic_score(features)
    suggestions, warnings = suggestions_and_warnings(features)
    return HeuristicResult(
        score=score,
        category=category_from_score(score),
        suggested_volume_range=OPTIMAL_SET_RANGES[features["muscle_group"]],
        warnings=warnings,
        suggestions=suggestions,
    )

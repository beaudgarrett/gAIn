from pathlib import Path
import sys

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from gain.modeling import train_and_evaluate


if __name__ == "__main__":
    metrics, artifacts = train_and_evaluate()
    print("Best model:", metrics["best_model"])
    print("Dataset:", artifacts.dataset_path)
    print("Metrics:", artifacts.metrics_path)
    print("Chart:", artifacts.chart_path)
    print("Model bundle:", artifacts.model_path)

const form = document.getElementById("predictForm");
const retrainButton = document.getElementById("retrainButton");
const weeklySetsInput = document.getElementById("weekly_sets");
const weeklySetsValue = document.getElementById("weekly_sets_value");
const scoreValue = document.getElementById("scoreValue");
const categoryBadge = document.getElementById("categoryBadge");
const heuristicValue = document.getElementById("heuristicValue");
const volumeRange = document.getElementById("volumeRange");
const volumePosition = document.getElementById("volumePosition");
const modelName = document.getElementById("modelName");
const percentileValue = document.getElementById("percentileValue");
const heuristicGapValue = document.getElementById("heuristicGapValue");
const recoveryIndexValue = document.getElementById("recoveryIndexValue");
const suggestionsList = document.getElementById("suggestionsList");
const warningsList = document.getElementById("warningsList");
const metricsTable = document.getElementById("metricsTable");
const projectionCanvas = document.getElementById("projectionCanvas");
const readinessCanvas = document.getElementById("readinessCanvas");
const comparisonCanvas = document.getElementById("comparisonCanvas");
const metricsCanvas = document.getElementById("metricsCanvas");
const distributionCanvas = document.getElementById("distributionCanvas");
const importanceCanvas = document.getElementById("importanceCanvas");
const scatterCanvas = document.getElementById("scatterCanvas");

const numericFields = [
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
];

const canvasContexts = {
  projection: projectionCanvas.getContext("2d"),
  readiness: readinessCanvas.getContext("2d"),
  comparison: comparisonCanvas.getContext("2d"),
  metrics: metricsCanvas.getContext("2d"),
  distribution: distributionCanvas.getContext("2d"),
  importance: importanceCanvas.getContext("2d"),
  scatter: scatterCanvas.getContext("2d"),
};

let latestRequestId = 0;
let scheduledPrediction = null;
let currentMetrics = null;

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

function getPayload() {
  const payload = Object.fromEntries(new FormData(form).entries());
  for (const field of numericFields) {
    payload[field] = Number(payload[field]);
  }
  return payload;
}

function setFormValues(values) {
  for (const [key, value] of Object.entries(values)) {
    const element = document.getElementById(key);
    if (element) {
      element.value = value;
    }
  }
  weeklySetsValue.textContent = `${weeklySetsInput.value} sets/week`;
}

function setCategoryBadge(category) {
  categoryBadge.textContent = category;
  categoryBadge.className = "category-badge";
  const normalized = String(category).toLowerCase();
  if (["low", "moderate", "high"].includes(normalized)) {
    categoryBadge.classList.add(normalized);
  } else {
    categoryBadge.classList.add("neutral");
  }
}

function renderList(element, items) {
  element.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderMetrics(metrics) {
  currentMetrics = metrics;
  const modelRows = Object.entries(metrics.models)
    .map(([name, values]) => `
      <tr>
        <td>${name.replaceAll("_", " ")}</td>
        <td>${values.rmse.toFixed(2)}</td>
        <td>${values.mae.toFixed(2)}</td>
        <td>${values.r2.toFixed(3)}</td>
      </tr>
    `)
    .join("");

  metricsTable.innerHTML = `
    <div class="comparison-grid stats-grid">
      <div class="comparison-card">
        <span class="metric-label">Synthetic samples</span>
        <strong>${metrics.samples}</strong>
      </div>
      <div class="comparison-card">
        <span class="metric-label">Target mean</span>
        <strong>${metrics.target_summary.mean}</strong>
      </div>
      <div class="comparison-card">
        <span class="metric-label">Target spread</span>
        <strong>σ ${metrics.target_summary.std}</strong>
      </div>
    </div>
    <table class="metrics-table">
      <thead>
        <tr>
          <th>Model</th>
          <th>RMSE</th>
          <th>MAE</th>
          <th>R²</th>
        </tr>
      </thead>
      <tbody>
        ${modelRows}
        <tr>
          <td>heuristic baseline</td>
          <td>${metrics.heuristic_baseline.rmse.toFixed(2)}</td>
          <td>${metrics.heuristic_baseline.mae.toFixed(2)}</td>
          <td>${metrics.heuristic_baseline.r2.toFixed(3)}</td>
        </tr>
      </tbody>
    </table>
  `;

  drawModelMetrics(metrics.graphs.model_metrics);
  drawScoreDistribution(metrics.graphs.score_distribution);
  drawFeatureImportance(metrics.graphs.feature_importance);
  drawPredictionScatter(metrics.graphs.prediction_scatter);
}

function renderPrediction(prediction) {
  scoreValue.textContent = prediction.hypertrophy_score.toFixed(1);
  setCategoryBadge(prediction.growth_category);
  heuristicValue.textContent = `${prediction.heuristic_baseline.score.toFixed(1)} · ${prediction.heuristic_baseline.category}`;
  volumeRange.textContent = `${prediction.suggested_volume_range[0]}-${prediction.suggested_volume_range[1]} sets`;
  volumePosition.textContent = prediction.volume_position.replaceAll("_", " ");
  modelName.textContent = prediction.model_name.replaceAll("_", " ");
  percentileValue.textContent = `${prediction.score_context.predicted_percentile.toFixed(1)}th percentile`;
  heuristicGapValue.textContent = `${prediction.score_context.heuristic_gap >= 0 ? "+" : ""}${prediction.score_context.heuristic_gap.toFixed(1)}`;
  recoveryIndexValue.textContent = `${prediction.score_context.recovery_index.toFixed(1)} / 100`;
  renderList(suggestionsList, prediction.suggestions);
  renderList(warningsList, prediction.warnings);
  drawReadinessProfile(prediction.graphs.readiness_profile);
  drawScoreComparison(prediction.graphs.score_comparison);
}

function clearCanvas(canvas, context) {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "rgba(2, 6, 23, 0.95)";
  context.fillRect(0, 0, canvas.width, canvas.height);
}

function drawAxes(context, width, height, padding, xLabel, yLabel) {
  context.strokeStyle = "rgba(148, 163, 184, 0.28)";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(padding, padding * 0.6);
  context.lineTo(padding, height - padding);
  context.lineTo(width - padding * 0.6, height - padding);
  context.stroke();

  context.fillStyle = "#94a3b8";
  context.font = "12px sans-serif";
  if (xLabel) {
    context.fillText(xLabel, width - padding * 1.6, height - 10);
  }
  if (yLabel) {
    context.save();
    context.translate(16, height / 2);
    context.rotate(-Math.PI / 2);
    context.fillText(yLabel, 0, 0);
    context.restore();
  }
}

function drawProjection(points, currentSets, optimalRange) {
  const context = canvasContexts.projection;
  const { width, height } = projectionCanvas;
  const padding = 42;
  clearCanvas(projectionCanvas, context);

  context.fillStyle = "rgba(34, 197, 94, 0.10)";
  const rangeStart = padding + ((optimalRange[0] - 4) / 26) * (width - padding * 2);
  const rangeWidth = ((optimalRange[1] - optimalRange[0]) / 26) * (width - padding * 2);
  context.fillRect(rangeStart, padding / 2, rangeWidth, height - padding * 1.25);

  drawAxes(context, width, height, padding, "Weekly sets", "Score");

  context.beginPath();
  context.lineWidth = 4;
  context.strokeStyle = "#38bdf8";
  points.forEach((point, index) => {
    const x = padding + ((point.weekly_sets - 4) / 26) * (width - padding * 2);
    const y = height - padding - (point.hypertrophy_score / 100) * (height - padding * 2);
    if (index === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  });
  context.stroke();

  const currentPoint = points.find((point) => point.weekly_sets === currentSets);
  if (currentPoint) {
    const x = padding + ((currentPoint.weekly_sets - 4) / 26) * (width - padding * 2);
    const y = height - padding - (currentPoint.hypertrophy_score / 100) * (height - padding * 2);
    context.fillStyle = "#f8fafc";
    context.beginPath();
    context.arc(x, y, 7, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#e2e8f0";
    context.fillText(`${currentPoint.weekly_sets} sets · ${currentPoint.hypertrophy_score.toFixed(1)}`, x - 40, y - 12);
  }

  context.fillStyle = "#94a3b8";
  for (let sets = 4; sets <= 30; sets += 4) {
    const x = padding + ((sets - 4) / 26) * (width - padding * 2);
    context.fillText(String(sets), x - 6, height - 14);
  }

  for (let score = 0; score <= 100; score += 25) {
    const y = height - padding - (score / 100) * (height - padding * 2);
    context.fillText(String(score), 10, y + 4);
  }
}

function drawReadinessProfile(profile) {
  const context = canvasContexts.readiness;
  const { width, height } = readinessCanvas;
  const padding = 34;
  clearCanvas(readinessCanvas, context);
  drawAxes(context, width, height, padding, "", "Score");

  const barWidth = ((width - padding * 2) / profile.values.length) * 0.55;
  profile.values.forEach((value, index) => {
    const columnWidth = (width - padding * 2) / profile.values.length;
    const x = padding + index * columnWidth + (columnWidth - barWidth) / 2;
    const y = height - padding - (value / 100) * (height - padding * 1.8);
    const barHeight = height - padding - y;

    context.fillStyle = ["#38bdf8", "#22c55e", "#f59e0b", "#a855f7", "#f97316"][index % 5];
    context.fillRect(x, y, barWidth, barHeight);
    context.fillStyle = "#e2e8f0";
    context.fillText(`${value.toFixed(0)}`, x + 8, y - 8);
    context.fillStyle = "#94a3b8";
    context.fillText(profile.labels[index], x - 4, height - 12);
  });
}

function drawScoreComparison(graph) {
  const context = canvasContexts.comparison;
  const { width, height } = comparisonCanvas;
  const padding = 34;
  clearCanvas(comparisonCanvas, context);
  drawAxes(context, width, height, padding, "", "Score");

  const maxValue = 100;
  graph.values.forEach((value, index) => {
    const groupWidth = (width - padding * 2) / graph.values.length;
    const barWidth = groupWidth * 0.42;
    const x = padding + index * groupWidth + groupWidth * 0.29;
    const y = height - padding - (value / maxValue) * (height - padding * 1.8);
    const barHeight = height - padding - y;
    context.fillStyle = index === 0 ? "#38bdf8" : "#f59e0b";
    context.fillRect(x, y, barWidth, barHeight);
    context.fillStyle = "#e2e8f0";
    context.fillText(value.toFixed(1), x + 10, y - 8);
    context.fillStyle = "#94a3b8";
    context.fillText(graph.labels[index], x - 8, height - 12);
  });
}

function drawModelMetrics(graph) {
  const context = canvasContexts.metrics;
  const { width, height } = metricsCanvas;
  const padding = 42;
  clearCanvas(metricsCanvas, context);
  drawAxes(context, width, height, padding, "Model", "Error");

  const maxValue = Math.max(...graph.rmse, ...graph.mae) * 1.2;
  graph.labels.forEach((label, index) => {
    const groupWidth = (width - padding * 2) / graph.labels.length;
    const barWidth = groupWidth * 0.24;
    const baseX = padding + index * groupWidth + groupWidth * 0.2;
    const rmseY = height - padding - (graph.rmse[index] / maxValue) * (height - padding * 1.8);
    const maeY = height - padding - (graph.mae[index] / maxValue) * (height - padding * 1.8);

    context.fillStyle = "#38bdf8";
    context.fillRect(baseX, rmseY, barWidth, height - padding - rmseY);
    context.fillStyle = "#0ea5e9";
    context.fillRect(baseX + barWidth + 6, maeY, barWidth, height - padding - maeY);

    context.fillStyle = "#94a3b8";
    context.fillText(label.replaceAll("_", " "), baseX - 10, height - 12);
  });

  context.fillStyle = "#e2e8f0";
  context.fillText("RMSE", width - 120, 22);
  context.fillStyle = "#38bdf8";
  context.fillRect(width - 170, 14, 22, 8);
  context.fillStyle = "#e2e8f0";
  context.fillText("MAE", width - 54, 22);
  context.fillStyle = "#0ea5e9";
  context.fillRect(width - 98, 14, 22, 8);
}

function drawScoreDistribution(graph) {
  const context = canvasContexts.distribution;
  const { width, height } = distributionCanvas;
  const padding = 40;
  clearCanvas(distributionCanvas, context);
  drawAxes(context, width, height, padding, "Score bin", "Count");

  const maxCount = Math.max(...graph.counts, 1);
  const barWidth = ((width - padding * 2) / graph.counts.length) * 0.76;
  graph.counts.forEach((count, index) => {
    const step = (width - padding * 2) / graph.counts.length;
    const x = padding + index * step + (step - barWidth) / 2;
    const y = height - padding - (count / maxCount) * (height - padding * 1.8);
    context.fillStyle = "rgba(34, 197, 94, 0.85)";
    context.fillRect(x, y, barWidth, height - padding - y);
    if (index % 2 === 0) {
      context.fillStyle = "#94a3b8";
      context.fillText(String(graph.bins[index]), x - 2, height - 12);
    }
  });
}

function formatFeatureLabel(label) {
  return label
    .replace("muscle_group_", "muscle: ")
    .replace("exercise_type_", "exercise: ")
    .replace("calorie_state_", "calories: ")
    .replaceAll("_", " ");
}

function drawFeatureImportance(graph) {
  const context = canvasContexts.importance;
  const { width, height } = importanceCanvas;
  const labelColumnWidth = 170;
  const padding = 34;
  clearCanvas(importanceCanvas, context);

  context.strokeStyle = "rgba(148, 163, 184, 0.28)";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(labelColumnWidth, padding * 0.7);
  context.lineTo(labelColumnWidth, height - padding);
  context.lineTo(width - padding * 0.7, height - padding);
  context.stroke();

  context.fillStyle = "#94a3b8";
  context.font = "12px sans-serif";
  context.fillText("Importance %", width - 108, height - 10);

  const maxValue = Math.max(...graph.values, 1);
  const rowHeight = (height - padding * 1.5) / graph.values.length;
  graph.values.forEach((value, index) => {
    const y = padding * 0.7 + index * rowHeight;
    const barWidth = (value / maxValue) * (width - labelColumnWidth - padding * 1.9);
    const label = formatFeatureLabel(graph.labels[index]);

    context.fillStyle = "#94a3b8";
    context.textAlign = "right";
    context.textBaseline = "middle";
    context.fillText(label, labelColumnWidth - 12, y + rowHeight * 0.28);

    context.fillStyle = "rgba(56, 189, 248, 0.82)";
    context.fillRect(labelColumnWidth + 8, y, barWidth, rowHeight * 0.56);

    context.fillStyle = "#e2e8f0";
    context.textAlign = "left";
    context.fillText(`${value.toFixed(1)}%`, labelColumnWidth + barWidth + 18, y + rowHeight * 0.28);
  });

  context.textAlign = "left";
  context.textBaseline = "alphabetic";
}

function drawPredictionScatter(graph) {
  const context = canvasContexts.scatter;
  const { width, height } = scatterCanvas;
  const padding = 48;
  clearCanvas(scatterCanvas, context);
  drawAxes(context, width, height, padding, "Actual score", "Predicted score");

  const xFor = (value) => padding + (value / 100) * (width - padding * 2);
  const yFor = (value) => height - padding - (value / 100) * (height - padding * 2);

  context.strokeStyle = "rgba(148, 163, 184, 0.35)";
  context.beginPath();
  context.moveTo(xFor(0), yFor(0));
  context.lineTo(xFor(100), yFor(100));
  context.stroke();

  graph.actual.forEach((actual, index) => {
    context.fillStyle = "rgba(56, 189, 248, 0.8)";
    context.beginPath();
    context.arc(xFor(actual), yFor(graph.predicted[index]), 3.2, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "rgba(245, 158, 11, 0.55)";
    context.beginPath();
    context.arc(xFor(actual), yFor(graph.heuristic[index]), 3.2, 0, Math.PI * 2);
    context.fill();
  });

  context.fillStyle = "#e2e8f0";
  context.fillText("ML", width - 130, 20);
  context.fillStyle = "rgba(56, 189, 248, 0.8)";
  context.fillRect(width - 162, 12, 18, 8);
  context.fillStyle = "#e2e8f0";
  context.fillText("Heuristic", width - 58, 20);
  context.fillStyle = "rgba(245, 158, 11, 0.7)";
  context.fillRect(width - 98, 12, 18, 8);
}

async function predictAndRender() {
  const payload = getPayload();
  const requestId = ++latestRequestId;

  const prediction = await requestJson("/api/predict", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (requestId !== latestRequestId) {
    return;
  }

  renderPrediction(prediction);

  const projection = await requestJson("/api/projection", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (requestId !== latestRequestId) {
    return;
  }

  drawProjection(projection.points, payload.weekly_sets, prediction.suggested_volume_range);
}

function schedulePrediction(delay = 160) {
  if (scheduledPrediction) {
    window.clearTimeout(scheduledPrediction);
  }

  scheduledPrediction = window.setTimeout(() => {
    scheduledPrediction = null;
    predictAndRender().catch(handleRenderError);
  }, delay);
}

function handleRenderError(error) {
  scoreValue.textContent = "Error";
  setCategoryBadge("Unable to load");
  renderList(suggestionsList, [error.message]);
  renderList(warningsList, ["Check the server output for more details."]);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (scheduledPrediction) {
    window.clearTimeout(scheduledPrediction);
    scheduledPrediction = null;
  }
  await predictAndRender();
});

form.addEventListener("input", (event) => {
  if (event.target === weeklySetsInput) {
    weeklySetsValue.textContent = `${weeklySetsInput.value} sets/week`;
  }
  schedulePrediction();
});

form.addEventListener("change", () => {
  schedulePrediction(0);
});

retrainButton.addEventListener("click", async () => {
  retrainButton.disabled = true;
  retrainButton.textContent = "Retraining…";
  try {
    const metrics = await requestJson("/api/train");
    renderMetrics(metrics);
    await predictAndRender();
  } finally {
    retrainButton.disabled = false;
    retrainButton.textContent = "Retrain models";
  }
});

async function initialize() {
  const [defaults, metrics] = await Promise.all([
    requestJson("/api/default-input"),
    requestJson("/api/metrics"),
  ]);
  setFormValues(defaults);
  renderMetrics(metrics);
  await predictAndRender();
}

initialize().catch(handleRenderError);

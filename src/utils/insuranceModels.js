const NUMERIC_FIELDS = ['MontantDemande', 'PrimeAnnuelle'];
const CATEGORICAL_FIELDS = ['productName', 'claimType', 'governorat'];
const EPOCHS = 140;

const numericValue = (value) => Math.max(0, Number(value) || 0);
const logFeature = (value) => Math.log1p(numericValue(value));

function createEncoder(rows) {
  const numericStats = NUMERIC_FIELDS.map((field) => {
    const values = rows.map((row) => logFeature(row[field]));
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
    return { field, mean, deviation: Math.sqrt(variance) || 1 };
  });
  const categories = CATEGORICAL_FIELDS.map((field) => ({
    field,
    values: [...new Set(rows.map((row) => String(row[field] || 'Inconnu')))].sort()
  }));
  const featureCount = 1 + numericStats.length + categories.reduce((sum, item) => sum + item.values.length, 0);

  return {
    featureCount,
    encode(row) {
      const vector = [1];
      numericStats.forEach(({ field, mean, deviation }) => {
        vector.push((logFeature(row[field]) - mean) / deviation);
      });
      categories.forEach(({ field, values }) => {
        const selected = String(row[field] || 'Inconnu');
        values.forEach((value) => vector.push(value === selected ? 1 : 0));
      });
      return vector;
    }
  };
}

function fitLogisticRegression(features, labels) {
  const weights = Array(features[0].length).fill(0);
  const positiveCount = labels.filter(Boolean).length;
  const negativeCount = labels.length - positiveCount;
  const sampleWeights = labels.map((label) => label ? labels.length / (2 * positiveCount) : labels.length / (2 * negativeCount));
  const learningRate = 0.16;
  const regularization = 0.002;

  for (let epoch = 0; epoch < EPOCHS; epoch += 1) {
    const gradients = Array(weights.length).fill(0);
    features.forEach((vector, rowIndex) => {
      const score = vector.reduce((sum, value, index) => sum + value * weights[index], 0);
      const probability = score >= 0 ? 1 / (1 + Math.exp(-score)) : Math.exp(score) / (1 + Math.exp(score));
      const error = (probability - labels[rowIndex]) * sampleWeights[rowIndex];
      vector.forEach((value, index) => {
        gradients[index] += error * value;
      });
    });
    weights.forEach((weight, index) => {
      const penalty = index === 0 ? 0 : regularization * weight;
      weights[index] -= learningRate * (gradients[index] / features.length + penalty);
    });
  }

  return (vector) => {
    const score = vector.reduce((sum, value, index) => sum + value * weights[index], 0);
    return score >= 0 ? 1 / (1 + Math.exp(-score)) : Math.exp(score) / (1 + Math.exp(score));
  };
}

function fitLinearRegression(features, targets) {
  const targetMean = targets.reduce((sum, value) => sum + value, 0) / targets.length;
  const targetDeviation = Math.sqrt(targets.reduce((sum, value) => sum + (value - targetMean) ** 2, 0) / targets.length) || 1;
  const normalizedTargets = targets.map((value) => (value - targetMean) / targetDeviation);
  const weights = Array(features[0].length).fill(0);
  const learningRate = 0.12;
  const regularization = 0.004;

  for (let epoch = 0; epoch < EPOCHS; epoch += 1) {
    const gradients = Array(weights.length).fill(0);
    features.forEach((vector, rowIndex) => {
      const prediction = vector.reduce((sum, value, index) => sum + value * weights[index], 0);
      const error = prediction - normalizedTargets[rowIndex];
      vector.forEach((value, index) => {
        gradients[index] += error * value;
      });
    });
    weights.forEach((weight, index) => {
      const penalty = index === 0 ? 0 : regularization * weight;
      weights[index] -= learningRate * (gradients[index] / features.length + penalty);
    });
  }

  return (vector) => {
    const normalizedPrediction = vector.reduce((sum, value, index) => sum + value * weights[index], 0);
    return Math.max(0, Math.expm1(normalizedPrediction * targetDeviation + targetMean));
  };
}

function classificationMetrics(probabilities, labels) {
  let correct = 0;
  let truePositive = 0;
  let falsePositive = 0;
  let falseNegative = 0;
  probabilities.forEach((probability, index) => {
    const prediction = probability >= 0.5 ? 1 : 0;
    if (prediction === labels[index]) correct += 1;
    if (prediction && labels[index]) truePositive += 1;
    if (prediction && !labels[index]) falsePositive += 1;
    if (!prediction && labels[index]) falseNegative += 1;
  });
  const precision = truePositive / (truePositive + falsePositive || 1);
  const recall = truePositive / (truePositive + falseNegative || 1);
  return {
    accuracy: correct / labels.length,
    precision,
    recall,
    f1: 2 * precision * recall / (precision + recall || 1)
  };
}

function regressionMetrics(predictions, targets) {
  const mean = targets.reduce((sum, value) => sum + value, 0) / targets.length;
  let absoluteError = 0;
  let squaredError = 0;
  let totalVariance = 0;
  predictions.forEach((prediction, index) => {
    const error = prediction - targets[index];
    absoluteError += Math.abs(error);
    squaredError += error ** 2;
    totalVariance += (targets[index] - mean) ** 2;
  });
  return {
    mae: absoluteError / targets.length,
    rmse: Math.sqrt(squaredError / targets.length),
    r2: totalVariance ? 1 - squaredError / totalVariance : 0
  };
}

export function trainClaimsModels(claims) {
  const rows = claims.filter((row) => Number.isFinite(Number(row.MontantDemande)) && Number.isFinite(Number(row.MontantRembourse)));
  if (rows.length < 20) return null;

  const validation = rows.filter((row, index) => (Number(row.SinistreKey) || index + 1) % 5 === 0);
  const training = rows.filter((row, index) => (Number(row.SinistreKey) || index + 1) % 5 !== 0);
  if (validation.length < 2) return null;

  const trainingAmounts = training.map((row) => numericValue(row.MontantRembourse)).sort((a, b) => a - b);
  const trainingHighCostThreshold = trainingAmounts[Math.floor((trainingAmounts.length - 1) * 0.75)];
  const trainingLabels = training.map((row) => Number(numericValue(row.MontantRembourse) >= trainingHighCostThreshold));
  const validationLabels = validation.map((row) => Number(numericValue(row.MontantRembourse) >= trainingHighCostThreshold));
  if (new Set(trainingLabels).size < 2) return null;

  const validationEncoder = createEncoder(training);
  const trainingFeatures = training.map(validationEncoder.encode);
  const validationFeatures = validation.map(validationEncoder.encode);
  const validationClassifier = fitLogisticRegression(trainingFeatures, trainingLabels);
  const classification = classificationMetrics(validationFeatures.map(validationClassifier), validationLabels);
  const validationTargets = validation.map((row) => Math.log1p(numericValue(row.MontantRembourse)));
  const validationRegressor = fitLinearRegression(
    trainingFeatures,
    training.map((row) => Math.log1p(numericValue(row.MontantRembourse)))
  );
  const prediction = (row) => validationRegressor(validationEncoder.encode(row));
  const regression = regressionMetrics(validation.map(prediction), validation.map((row) => numericValue(row.MontantRembourse)));

  const fullEncoder = createEncoder(rows);
  const fullFeatures = rows.map(fullEncoder.encode);
  const fullAmounts = rows.map((row) => numericValue(row.MontantRembourse)).sort((a, b) => a - b);
  const highCostThreshold = fullAmounts[Math.floor((fullAmounts.length - 1) * 0.75)];
  const classifier = fitLogisticRegression(
    fullFeatures,
    rows.map((row) => Number(numericValue(row.MontantRembourse) >= highCostThreshold))
  );
  const regressor = fitLinearRegression(fullFeatures, rows.map((row) => Math.log1p(numericValue(row.MontantRembourse))));

  return {
    sampleCount: rows.length,
    trainingCount: training.length,
    validationCount: validation.length,
    highCostThreshold,
    classification,
    regression,
    predictHighCostRisk: (row) => classifier(fullEncoder.encode(row)),
    predictReimbursement: (row) => regressor(fullEncoder.encode(row))
  };
}
/**
 * Calculate basic statistical measures (mean, std dev)
 */
export const calculateMean = (values) => {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
};

export const calculateStandardDeviation = (values) => {
  if (values.length === 0) return 0;
  const mean = calculateMean(values);
  const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
  return Math.sqrt(variance);
};

/**
 * Normal cumulative distribution function (CDF) for standard normal variable
 * Important for Black-Scholes Formula
 */
// Approximation using Error Function (erf)
export const standardNormalCDF = (x) => {
  const sign = x < 0 ? -1 : 1;
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  
  const erf = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
};

/**
 * Normal probability density function (PDF)
 */
export const standardNormalPDF = (x) => {
  return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * x * x);
};

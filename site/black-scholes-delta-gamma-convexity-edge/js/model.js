// Abramowitz-Stegun error function approximation (max error ~1.5e-7)
function erf(x) {
  const s = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return s * y;
}
export function normCdf(x) {
  return 0.5 * (1 + erf(x / Math.SQRT2));
}
export function normPdf(x) {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}
export function bsPrice(S, K, T, r, sigma) {
  const t = Math.max(1e-6, T);
  const sigSqrt = sigma * Math.sqrt(t);
  const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * t) / sigSqrt;
  const d2 = d1 - sigSqrt;
  const call = S * normCdf(d1) - K * Math.exp(-r * t) * normCdf(d2);
  const put = K * Math.exp(-r * t) * normCdf(-d2) - S * normCdf(-d1);
  const delta = normCdf(d1);
  const gamma = normPdf(d1) / (S * sigSqrt);
  return { call, put, delta, gamma, d1, d2 };
}

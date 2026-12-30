function normPdf(x) { return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI); }
function normCdf(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * ax);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return 0.5 * (1 + sign * erf);
}
export function compute({ fwd = 20, strike = 20, sigmaAbs = 15, timeYr = 0.25 } = {}) {
  const F = Number(fwd);
  const K = Number(strike);
  const s = Math.max(0.5, Number(sigmaAbs) || 15);
  const T = Math.max(0.01, Number(timeYr) || 0.25);
  const st = s * Math.sqrt(T);
  const d = (F - K) / st;
  const callUsd = (F - K) * normCdf(d) + st * normPdf(d);
  const putUsd = callUsd - (F - K);
  const delta = normCdf(d);
  return { callUsd, putUsd, delta, st };
}

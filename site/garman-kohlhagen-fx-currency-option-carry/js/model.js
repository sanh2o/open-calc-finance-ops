function erf(x) {
  const s = x < 0 ? -1 : 1; x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t*Math.exp(-x*x);
  return s * y;
}
function normCdf(x) { return 0.5 * (1 + erf(x / Math.SQRT2)); }
export function compute({ rdPct = 5, rfPct = 2, volPct = 10, years = 1 } = {}) {
  const S = 100, K = 100;
  const rd = (Number.isFinite(Number(rdPct)) ? Number(rdPct) : 5) / 100;
  const rf = (Number.isFinite(Number(rfPct)) ? Number(rfPct) : 2) / 100;
  const sig = Math.max(0.02, (Number.isFinite(Number(volPct)) ? Number(volPct) : 10) / 100);
  const T = Math.max(0.05, Number.isFinite(Number(years)) ? Number(years) : 1);
  const st = sig * Math.sqrt(T);
  const d1 = ((rd - rf + 0.5 * sig * sig) * T) / st;
  const d2 = d1 - st;
  const callPct = (S * Math.exp(-rf * T) * normCdf(d1) - K * Math.exp(-rd * T) * normCdf(d2));
  const putPct = (K * Math.exp(-rd * T) * normCdf(-d2) - S * Math.exp(-rf * T) * normCdf(-d1));
  const fwd = S * Math.exp((rd - rf) * T);
  return { callPct, putPct, fwd, callMinusPut: callPct - putPct };
}

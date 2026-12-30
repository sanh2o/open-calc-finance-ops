function erf(x) {
  const s = x < 0 ? -1 : 1; x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t*Math.exp(-x*x);
  return s * y;
}
function normCdf(x) { return 0.5 * (1 + erf(x / Math.SQRT2)); }
export function compute({ fut = 80, strike = 80, volPct = 30, years = 0.5 } = {}) {
  const F = Math.max(5, Number.isFinite(Number(fut)) ? Number(fut) : 80);
  const K = Math.max(5, Number.isFinite(Number(strike)) ? Number(strike) : 80);
  const sig = Math.max(0.02, (Number.isFinite(Number(volPct)) ? Number(volPct) : 30) / 100);
  const T = Math.max(0.02, Number.isFinite(Number(years)) ? Number(years) : 0.5);
  const r = 0.05;
  const disc = Math.exp(-r * T);
  const st = sig * Math.sqrt(T);
  const d1 = (Math.log(F / K) + 0.5 * sig * sig * T) / st;
  const d2 = d1 - st;
  const call = disc * (F * normCdf(d1) - K * normCdf(d2));
  const put = disc * (K * normCdf(-d2) - F * normCdf(-d1));
  return { call, put, disc, pctOfFut: (call / F) * 100 };
}

function erf(x) {
  const s = x < 0 ? -1 : 1; x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t*Math.exp(-x*x);
  return s * y;
}
function normCdf(x) { return 0.5 * (1 + erf(x / Math.SQRT2)); }
export function compute({ assets = 150, debt = 100, sigPct = 25, years = 1 } = {}) {
  const V = Math.max(10, Number.isFinite(Number(assets)) ? Number(assets) : 150);
  const D = Math.max(10, Number.isFinite(Number(debt)) ? Number(debt) : 100);
  const sig = Math.max(0.05, (Number.isFinite(Number(sigPct)) ? Number(sigPct) : 25) / 100);
  const T = Math.max(0.1, Number.isFinite(Number(years)) ? Number(years) : 1);
  const mu = 0.05;
  const dd = (Math.log(V / D) + (mu - 0.5 * sig * sig) * T) / (sig * Math.sqrt(T));
  const defaultPct = normCdf(-dd) * 100;
  return { dd, defaultPct, leveragePct: (D / V) * 100 };
}

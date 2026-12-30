function erf(x) {
  const s = x < 0 ? -1 : 1; x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t*Math.exp(-x*x);
  return s * y;
}
function normCdf(x) { return 0.5 * (1 + erf(x / Math.SQRT2)); }
export function compute({ s1 = 100, s2 = 100, sig1Pct = 30, sig2Pct = 30, corr = 0.0, years = 1 } = {}) {
  const S1 = Math.max(1, Number.isFinite(Number(s1)) ? Number(s1) : 100);
  const S2 = Math.max(1, Number.isFinite(Number(s2)) ? Number(s2) : 100);
  const v1 = Math.max(0.01, (Number.isFinite(Number(sig1Pct)) ? Number(sig1Pct) : 30) / 100);
  const v2 = Math.max(0.01, (Number.isFinite(Number(sig2Pct)) ? Number(sig2Pct) : 30) / 100);
  const rho = Math.max(-0.99, Math.min(1.0, Number.isFinite(Number(corr)) ? Number(corr) : 0));
  const T = Math.max(0.05, Number.isFinite(Number(years)) ? Number(years) : 1);
  const sig2 = Math.max(0, v1*v1 + v2*v2 - 2*rho*v1*v2);
  const sig = Math.sqrt(sig2);
  if (sig < 1e-9) {
    const val = Math.max(0, S1 - S2);
    return { optionVal: val, effVolPct: 0, pctOfS1: (val / S1) * 100 };
  }
  const st = sig * Math.sqrt(T);
  const d1 = (Math.log(S1 / S2) + 0.5 * sig2 * T) / st;
  const d2 = d1 - st;
  const val = S1 * normCdf(d1) - S2 * normCdf(d2);
  return { optionVal: val, effVolPct: sig * 100, pctOfS1: (val / S1) * 100 };
}

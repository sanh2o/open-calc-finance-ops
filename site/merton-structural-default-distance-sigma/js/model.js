function normCdf(x) {
  // Abramowitz & Stegun 7.1.26 erf approximation (err < 1.5e-7)
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * ax);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return 0.5 * (1 + sign * erf);
}
export function compute({ assetToDebt, assetVolPct, horizonYr }) {
  const ratio = Math.max(0.8, Number(assetToDebt));
  const sigma = Math.max(0.05, Number(assetVolPct) / 100);
  const T = Math.max(0.25, Number(horizonYr));
  const r = 0.06;
  const dd = (Math.log(ratio) + (r - 0.5 * sigma * sigma) * T) / (sigma * Math.sqrt(T));
  const pd = normCdf(-dd);
  const equityFrac = 1 - 1 / ratio;
  return { dd, pd, pdPct: pd * 100, equityFrac };
}

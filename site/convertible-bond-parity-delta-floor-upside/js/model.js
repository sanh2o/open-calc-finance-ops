function erf(x) {
  const s = x < 0 ? -1 : 1;
  x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t*Math.exp(-x*x);
  return s * y;
}
function normCdf(x) { return 0.5 * (1 + erf(x / Math.SQRT2)); }
export function convertibleValue(stock, bondFloor = 850, convRatio = 10, vol = 0.35, years = 4, rf = 0.04) {
  const parity = stock * convRatio;
  const strikePerShare = bondFloor / Math.max(1e-6, convRatio);
  const sd = Math.max(0.01, vol) * Math.sqrt(Math.max(0.001, years));
  const d1 = (Math.log(Math.max(1e-6, stock) / strikePerShare) + (rf + 0.5 * vol * vol) * years) / sd;
  const d2 = d1 - sd;
  const callPerShare = stock * normCdf(d1) - strikePerShare * Math.exp(-rf * years) * normCdf(d2);
  const value = bondFloor + convRatio * Math.max(0, callPerShare);
  return { parity, bondFloor, value, delta: normCdf(d1), premiumPct: ((value / Math.max(1e-6, parity)) - 1) * 100 };
}

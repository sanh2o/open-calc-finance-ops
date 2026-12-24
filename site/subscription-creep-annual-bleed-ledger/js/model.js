export function subFutureVal(monthly, years = 10, annualR = 0.07) {
  const r = annualR / 12, n = Math.round(years * 12);
  if (r <= 1e-9) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r);
}

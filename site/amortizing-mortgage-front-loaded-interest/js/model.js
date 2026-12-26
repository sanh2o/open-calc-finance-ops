export function monthlyPayment(principal, ratePct, years) {
  const r = ratePct / 100 / 12;
  const n = Math.round(years * 12);
  if (r <= 0) return principal / Math.max(1, n);
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}
export function totalInterest(principal, ratePct, years) {
  return monthlyPayment(principal, ratePct, years) * Math.round(years * 12) - principal;
}
export function month1InterestShare(ratePct, years) {
  const r = ratePct / 100 / 12;
  const pmt = monthlyPayment(1, ratePct, years);
  return pmt > 0 ? r / pmt : 0;
}
export function balanceAfterYears(principal, ratePct, totalYears, elapsedYears) {
  const r = ratePct / 100 / 12;
  const n = Math.round(totalYears * 12), k = Math.min(n, Math.round(elapsedYears * 12));
  if (r <= 0) return principal * (1 - k / n);
  return principal * ((Math.pow(1 + r, n) - Math.pow(1 + r, k)) / (Math.pow(1 + r, n) - 1));
}

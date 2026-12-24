export function overpayFrac(n) {
  return (Math.max(1, n) - 1) / (Math.max(1, n) + 1);
}
export function overpayAmt(eps, n) {
  return Math.max(0, eps) * overpayFrac(n);
}

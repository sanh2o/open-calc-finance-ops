export function eoq(D, S, H) {
  return Math.sqrt((2 * D * S) / Math.max(1e-9, H));
}
export function totalInvCost(Q, D, S, H) {
  return (D / Q) * S + (Q / 2) * H;
}
export function costRatioVsOpt(mult) {
  return 0.5 * (mult + 1 / mult);
}

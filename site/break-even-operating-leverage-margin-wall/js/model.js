export function ebit(rev, varPct, fixed) {
  return rev * (1 - varPct) - fixed;
}
export function breakEvenRev(varPct, fixed) {
  return fixed / Math.max(0.01, 1 - varPct);
}
export function dol(rev, varPct, fixed) {
  const cm = rev * (1 - varPct);
  const p = cm - fixed;
  return p <= 0 ? Infinity : cm / p;
}

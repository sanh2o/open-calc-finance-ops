export function exactDoubleYr(ratePct) {
  return Math.LN2 / Math.log(1 + Math.max(0.1, ratePct) / 100);
}
export function rule72Yr(ratePct) { return 72 / Math.max(0.1, ratePct); }
export function errPct(ratePct) {
  const ex = exactDoubleYr(ratePct);
  return ((rule72Yr(ratePct) - ex) / ex) * 100;
}

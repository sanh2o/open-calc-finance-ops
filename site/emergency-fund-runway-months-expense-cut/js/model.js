export function effRunway(baseMonths, cutPct) {
  return Math.max(0, baseMonths) / Math.max(0.1, 1 - cutPct / 100);
}
export function runwayMult(cutPct) {
  return 1 / Math.max(0.1, 1 - cutPct / 100);
}

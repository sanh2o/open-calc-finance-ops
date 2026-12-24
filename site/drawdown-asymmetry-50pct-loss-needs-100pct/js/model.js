export function reqGainPct(dropPct) {
  const d = Math.max(0, Math.min(99, dropPct)) / 100;
  return (d / (1 - d)) * 100;
}
export function recoverYears(dropPct, annualPct = 7) {
  const d = Math.max(0, Math.min(99, dropPct)) / 100;
  return Math.log(1 / (1 - d)) / Math.log(1 + annualPct / 100);
}

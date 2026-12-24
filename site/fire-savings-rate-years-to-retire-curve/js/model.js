export function fireYears(savePct, realPct = 5, swrPct = 4) {
  const s = Math.max(0.01, Math.min(0.99, savePct / 100));
  const r = Math.max(0.001, realPct / 100);
  const w = Math.max(0.01, swrPct / 100);
  return Math.log(1 + ((1 - s) / s) * (r / w)) / Math.log(1 + r);
}

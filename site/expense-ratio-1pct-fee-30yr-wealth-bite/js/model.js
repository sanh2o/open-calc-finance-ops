export function feeKeptFrac(feePct, grossPct = 7, years = 30) {
  return Math.pow((1 + (grossPct - feePct) / 100) / (1 + grossPct / 100), Math.max(0, years));
}
export function feeLostPct(feePct, grossPct = 7, years = 30) {
  return (1 - feeKeptFrac(feePct, grossPct, years)) * 100;
}

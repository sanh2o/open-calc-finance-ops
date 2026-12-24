export function baumolIndex(years, gPct = 3.0) {
  return Math.pow(1 + gPct / 100, Math.max(0, years));
}

export function realYieldPct(nomPct, inflPct, taxPct = 0) {
  const after = (nomPct / 100) * (1 - taxPct / 100);
  const v = ((1 + after) / (1 + inflPct / 100) - 1) * 100;
  return Math.abs(v) < 1e-12 ? 0 : v;
}
export function real10YrMult(nomPct, inflPct, taxPct = 0) {
  return Math.pow(1 + realYieldPct(nomPct, inflPct, taxPct) / 100, 10);
}

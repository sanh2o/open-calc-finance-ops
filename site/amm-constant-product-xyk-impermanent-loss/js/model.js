export function impermanentLossPct(priceRatio) {
  const r = Math.max(1e-6, priceRatio);
  return ((2 * Math.sqrt(r)) / (1 + r) - 1) * 100;
}
export function poolVsHoldRatio(priceRatio) {
  const r = Math.max(1e-6, priceRatio);
  return (2 * Math.sqrt(r)) / (1 + r);
}

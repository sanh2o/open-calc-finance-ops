export function gordonMultiple(r, g) {
  return 1 / Math.max(0.005, r - g);
}
export function gordonDuration(r, g) {
  // Price elasticity magnitude wrt r: |dP/P / dr| = 1 / (r - g)
  return 1 / Math.max(0.005, r - g);
}
export function pctDropForRateHike(r, g, deltaR = 0.01) {
  const p0 = gordonMultiple(r, g), p1 = gordonMultiple(r + deltaR, g);
  return (p1 - p0) / p0;
}

export function portVol(w1, s1, s2, rho) {
  const w2 = 1 - w1;
  const v = w1 * w1 * s1 * s1 + w2 * w2 * s2 * s2 + 2 * rho * w1 * w2 * s1 * s2;
  return Math.sqrt(Math.max(0, v));
}
export function portRet(w1, r1, r2) {
  return w1 * r1 + (1 - w1) * r2;
}
export function minVarWeight(s1, s2, rho) {
  const denom = s1 * s1 + s2 * s2 - 2 * rho * s1 * s2;
  if (Math.abs(denom) < 1e-12) return 0.5;
  return Math.min(1, Math.max(0, (s2 * s2 - rho * s1 * s2) / denom));
}

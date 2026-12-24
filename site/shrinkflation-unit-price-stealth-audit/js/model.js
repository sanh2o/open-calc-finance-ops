export function unitHikePct(p0, w0, p1, w1) {
  const u0 = p0 / Math.max(1, w0);
  const u1 = p1 / Math.max(1, w1);
  return ((u1 / u0) - 1) * 100;
}
export function flatCutHikePct(cutPct) {
  const f = Math.max(0, Math.min(0.9, cutPct / 100));
  return (f / (1 - f)) * 100;
}

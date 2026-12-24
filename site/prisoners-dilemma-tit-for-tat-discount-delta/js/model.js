export function critDelta(R = 3, T = 5, P = 1) {
  return (T - R) / Math.max(0.01, T - P);
}
export function coopPV(delta, R = 3) { return R / Math.max(0.01, 1 - delta); }
export function defectPV(delta, T = 5, P = 1) { return T + (delta * P) / Math.max(0.01, 1 - delta); }

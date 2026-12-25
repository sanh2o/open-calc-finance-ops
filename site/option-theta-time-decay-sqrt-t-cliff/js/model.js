export function atmOptionPrice(spot, iv, days) {
  const T = Math.max(0, days) / 365;
  return 0.39894228 * spot * iv * Math.sqrt(T);
}
export function atmThetaPerDay(spot, iv, days) {
  const d = Math.max(0.5, days);
  return -(0.39894228 * spot * iv) / (2 * Math.sqrt(d * 365));
}

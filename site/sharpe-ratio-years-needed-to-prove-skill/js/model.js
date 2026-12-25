export function yearsToProve(sr, z = 1.645) {
  return Math.pow(z / Math.max(0.01, sr), 2);
}
export function tStat(sr, years) {
  return sr * Math.sqrt(Math.max(0, years));
}
export function pOneSidedZeroSkill(sr, years) {
  // Normal survival approximation for 1 - Phi(t)
  const x = tStat(sr, years);
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp(-x * x / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x >= 0 ? p : 1 - p;
}

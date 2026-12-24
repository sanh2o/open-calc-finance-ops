export function milesValue(v0, devalRate, years) {
  return Math.max(0, v0) * Math.pow(1 - Math.max(0, Math.min(0.6, devalRate)), Math.max(0, years));
}
export function cashValue(v0, yieldRate, years) {
  return Math.max(0, v0) * Math.pow(1 + Math.max(0, yieldRate), Math.max(0, years));
}

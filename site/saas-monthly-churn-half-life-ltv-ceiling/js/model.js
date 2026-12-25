export function annualRetention(mChurn) {
  return Math.pow(1 - Math.max(0, Math.min(0.99, mChurn)), 12);
}
export function halfLifeMonths(mChurn) {
  if (mChurn <= 0) return Infinity;
  return Math.log(0.5) / Math.log(1 - Math.min(0.99, mChurn));
}
export function ltvMonths(mChurn) {
  return mChurn > 0 ? 1 / mChurn : Infinity;
}
export function steadyStateSubs(newPerMonth, mChurn) {
  return mChurn > 0 ? newPerMonth / mChurn : Infinity;
}

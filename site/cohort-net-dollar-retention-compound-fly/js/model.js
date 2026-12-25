export function cohortValue(arr0, ndr, years) {
  return arr0 * Math.pow(ndr, years);
}
export function halfLifeOrDouble(ndr) {
  if (Math.abs(ndr - 1) < 1e-6) return Infinity;
  return Math.abs(Math.LN2 / Math.log(ndr));
}

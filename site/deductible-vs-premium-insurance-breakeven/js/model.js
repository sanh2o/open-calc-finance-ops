export function breakevenRate(dPrem, dDed = 1000) {
  return Math.max(0, dPrem) / Math.max(1, dDed);
}
export function highDedGain(dPrem, dDed, claimRate) {
  return dPrem - claimRate * dDed;
}

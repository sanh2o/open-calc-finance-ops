export function tradeCreditAPR(discFrac, earlyDays, netDays) {
  const days = Math.max(1, netDays - earlyDays);
  return (discFrac / (1 - discFrac)) * (365 / days);
}
export function tradeCreditEAR(discFrac, earlyDays, netDays) {
  const days = Math.max(1, netDays - earlyDays);
  return Math.pow(1 + discFrac / (1 - discFrac), 365 / days) - 1;
}
export function cashLocked(annualRev, dsoDays) {
  return annualRev * (dsoDays / 365);
}

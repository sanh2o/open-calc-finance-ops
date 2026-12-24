export function fvEarly(pmt, ratePct, earlyYr = 10, waitYr = 30) {
  const rm = ratePct / 100 / 12, n1 = earlyYr * 12, n2 = waitYr * 12;
  if (rm === 0) return pmt * n1;
  return pmt * ((Math.pow(1 + rm, n1) - 1) / rm) * Math.pow(1 + rm, n2);
}
export function fvLate(pmt, ratePct, lateYr = 30) {
  const rm = ratePct / 100 / 12, n = lateYr * 12;
  if (rm === 0) return pmt * n;
  return pmt * ((Math.pow(1 + rm, n) - 1) / rm);
}

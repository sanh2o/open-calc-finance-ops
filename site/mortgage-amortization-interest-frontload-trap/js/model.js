export function monthlyPmt(prin, aprPct, years = 30) {
  const n = years * 12, i = aprPct / 100 / 12;
  if (i === 0) return prin / n;
  return (prin * i) / (1 - Math.pow(1 + i, -n));
}
export function totalInterest(prin, aprPct, years = 30) {
  return monthlyPmt(prin, aprPct, years) * years * 12 - prin;
}
export function month1IntShare(aprPct, years = 30) {
  const i = aprPct / 100 / 12, n = years * 12;
  if (i === 0) return 0;
  return 1 - Math.pow(1 + i, -n);
}

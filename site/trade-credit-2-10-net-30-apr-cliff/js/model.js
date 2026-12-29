export function compute({ discountPct, discountDays, netDays }) {
  const d = Math.max(0.001, Math.min(0.20, Number(discountPct) / 100));
  const t1 = Math.max(1, Number(discountDays));
  const t2 = Math.max(t1 + 1, Number(netDays));
  const extraDays = t2 - t1;
  const periodRate = d / (1 - d);
  const periodsPerYr = 365 / extraDays;
  const simpleApr = periodRate * periodsPerYr;
  const ear = Math.pow(1 + periodRate, periodsPerYr) - 1;
  const bleedPerM = 1000000 * d;
  return { extraDays, simpleApr, ear, bleedPerM };
}

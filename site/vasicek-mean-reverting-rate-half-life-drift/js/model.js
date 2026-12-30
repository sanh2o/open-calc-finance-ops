export function compute({ kappa, thetaPct, startPct }) {
  const k = Math.max(0.05, Number(kappa));
  const theta = Number(thetaPct);
  const r0 = Number(startPct);
  const halfLifeYr = Math.log(2) / k;
  const e2Yr = theta + (r0 - theta) * Math.exp(-k * 2);
  const e5Yr = theta + (r0 - theta) * Math.exp(-k * 5);
  // Stationary std dev assuming sigma = 1.2%/sqrt(yr)
  const statStdPct = 1.2 / Math.sqrt(2 * k);
  return { halfLifeYr, e2Yr, e5Yr, statStdPct };
}

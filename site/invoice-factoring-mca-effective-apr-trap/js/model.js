export function compute({ feePct, termDays, advancePct }) {
  const fee = Math.max(0.25, Math.min(60, Number(feePct)));
  const days = Math.max(7, Math.min(365, Number(termDays)));
  const adv = Math.max(50, Math.min(100, Number(advancePct)));
  // Periodic interest rate on actual cash advanced upfront
  const periodRate = fee / adv;
  const periodsPerYear = 365 / days;
  const simpleApr = periodRate * periodsPerYear;
  const effectiveEar = Math.pow(1 + periodRate, periodsPerYear) - 1;
  const annualCostPer100k = 100000 * simpleApr;
  return { periodRate, simpleApr, effectiveEar, annualCostPer100k };
}

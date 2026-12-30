export function compute({ days = 5, volDailyPct = 2.0, impactBps = 20 } = {}) {
  const T = Math.max(0.5, Number(days) || 5);
  const sig = Math.max(0.5, Number(volDailyPct) || 2) / 100;
  const eta = Math.max(2, Number(impactBps) || 20); // bps for 1-day dump
  const impactCostBps = eta / T;
  const timingRiskBps = (sig * Math.sqrt(T / 3) * 10000); // std dev of TWAP execution in bps
  const riskPenaltyBps = 0.002 * timingRiskBps * timingRiskBps; // lambda-weighted variance
  const totalObjBps = impactCostBps + riskPenaltyBps;
  return { impactCostBps, timingRiskBps, riskPenaltyBps, totalObjBps };
}

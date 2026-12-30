export function compute({ capexK, repairQuadK, replaceAgeYr }) {
  const P = Math.max(10, Number(capexK));
  const k = Math.max(0.2, Number(repairQuadK));
  const T = Math.max(1, Number(replaceAgeYr));
  const optAgeYr = Math.sqrt(P / k);
  const annualCostK = P / T + k * T;
  const optAnnualCostK = 2 * Math.sqrt(P * k);
  const wastePct = (annualCostK - optAnnualCostK) / optAnnualCostK;
  return { optAgeYr, annualCostK, optAnnualCostK, wastePct };
}

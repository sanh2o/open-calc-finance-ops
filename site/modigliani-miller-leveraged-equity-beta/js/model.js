export function compute({ betaU, deRatio, taxPct, rfPct, erpPct }) {
  const bu = Math.max(0.1, Number(betaU));
  const de = Math.max(0, Number(deRatio));
  const t = Math.max(0, Math.min(0.5, Number(taxPct) / 100));
  const rf = Number(rfPct) / 100;
  const erp = Number(erpPct) / 100;
  const betaL = bu * (1 + (1 - t) * de);
  const finRiskBeta = betaL - bu;
  const costEq = rf + betaL * erp;
  const unlevCostEq = rf + bu * erp;
  return { betaL, finRiskBeta, costEq, unlevCostEq };
}

export function transferCost(p, amountCad = 200, midRateInr = 61.5) {
  const fxCostCad = (p.fx_spread_pct / 100) * amountCad;
  const totalCostCad = p.flat_fee_cad + fxCostCad;
  const totalCostPct = (totalCostCad / Math.max(1, amountCad)) * 100;
  const gapToSdgPct = totalCostPct - 3.0;
  const receivedInr = Math.max(0, amountCad - totalCostCad) * midRateInr;
  return { ...p, amountCad, fxCostCad, totalCostCad, totalCostPct, gapToSdgPct, receivedInr };
}
export function summarizeProviders(providers, amountCad = 200, midRateInr = 61.5) {
  return providers.map((p) => transferCost(p, amountCad, midRateInr));
}

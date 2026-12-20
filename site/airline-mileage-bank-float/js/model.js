export function loyaltyMargin(d, saleCents, costCents, { breakagePct = d.breakage_pct } = {}) {
  const revUsdB = (d.miles_sold_b * 1e9 * (saleCents / 100)) / 1e9;
  const effCostUsdB = (d.miles_sold_b * 1e9 * (1 - breakagePct / 100) * (costCents / 100)) / 1e9;
  const profitUsdB = revUsdB - effCostUsdB;
  const marginPct = (profitUsdB / Math.max(0.01, revUsdB)) * 100;
  return { saleCents, costCents, revUsdB, effCostUsdB, profitUsdB, marginPct };
}

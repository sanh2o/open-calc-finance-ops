export function compute({ spendYr, feePerTx, ratePct }) {
  const Y = Math.max(1000, Number(spendYr));
  const F = Math.max(0.25, Number(feePerTx));
  const i = Math.max(0.001, Number(ratePct) / 100);
  const optTransfer = Math.sqrt((2 * Y * F) / i);
  const avgCash = optTransfer / 2;
  const tripsPerYr = Y / optTransfer;
  const totalCostYr = Math.sqrt(2 * Y * F * i);
  return { optTransfer, avgCash, tripsPerYr, totalCostYr };
}

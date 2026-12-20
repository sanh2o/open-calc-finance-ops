export function upiEconomics(row, { costPerTxnRs = 1.25, p2mFeeRs = 0 } = {}) {
  const txns = row.txns_b * 1e9;
  const totalCostCr = (txns * costPerTxnRs) / 1e7;
  const subsidyPerTxnRs = (row.subsidy_cr * 1e7) / Math.max(1, txns);
  const p2mTxns = txns * row.p2m_share;
  const mdrRevCr = (p2mTxns * p2mFeeRs) / 1e7;
  const uncoveredCr = Math.max(0, totalCostCr - row.subsidy_cr - mdrRevCr);
  const coveragePct = totalCostCr > 0 ? Math.min(1, (row.subsidy_cr + mdrRevCr) / totalCostCr) : 0;
  return { totalCostCr, subsidyPerTxnRs, mdrRevCr, uncoveredCr, uncoveredPerTxnRs: (uncoveredCr * 1e7) / Math.max(1, txns), coveragePct };
}
export function breakevenP2mFee(row, costPerTxnRs = 1.25) {
  const txns = row.txns_b * 1e9;
  const netCost = Math.max(0, txns * costPerTxnRs - row.subsidy_cr * 1e7);
  return netCost / Math.max(1, txns * row.p2m_share);
}

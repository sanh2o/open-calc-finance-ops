export function compute({ numWarehouses, corrRho, unitStockEach }) {
  const n = Math.max(1, Math.round(Number(numWarehouses)));
  const rho = Math.max(0, Math.min(1, Number(corrRho)));
  const ssEach = Math.max(10, Number(unitStockEach));
  const decentralUnits = n * ssEach;
  // Exact Eppen-Maister generalized correlation pooling factor: sqrt(1 + (n-1)*rho) / sqrt(n)
  const poolRatio = Math.sqrt((1 + (n - 1) * rho) / n);
  const pooledUnits = decentralUnits * poolRatio;
  const savingsPct = 1 - poolRatio;
  const unitsSaved = decentralUnits - pooledUnits;
  return { poolRatio, savingsPct, decentralUnits, pooledUnits, unitsSaved };
}

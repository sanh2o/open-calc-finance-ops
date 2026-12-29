export function compute({ totalSkus, paretoTop20Pct, classAPct }) {
  const N = Math.max(200, Number(totalSkus));
  const v20 = Math.max(0.20, Math.min(0.95, Number(paretoTop20Pct) / 100));
  const pA = Math.max(0.02, Math.min(0.35, Number(classAPct) / 100));
  const pB = Math.min(0.30, 1 - pA);
  const pC = Math.max(0, 1 - pA - pB);
  // Power-law Lorenz curve V(p) = p^alpha calibrated so V(0.20) = v20
  const alpha = Math.log(v20) / Math.log(0.20);
  const classAValueFrac = Math.pow(pA, alpha);
  const valueLeverage = classAValueFrac / pA;
  // Counts/yr: A=12x, B=4x (quarterly), C=1x (annual) vs full monthly audit = 12*N
  const annualCounts = N * (12 * pA + 4 * pB + 1 * pC);
  const fullMonthlyCounts = 12 * N;
  const laborSavingsFrac = 1 - annualCounts / fullMonthlyCounts;
  // At 25 SKUs counted per worker-hour
  const dailyCounts = annualCounts / 250;
  return { classAValueFrac, valueLeverage, annualCounts, laborSavingsFrac, dailyCounts };
}

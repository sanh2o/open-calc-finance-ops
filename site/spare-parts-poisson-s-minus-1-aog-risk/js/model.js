export function compute({ sparesS, annualFails, repairDays }) {
  const S = Math.max(0, Math.round(Number(sparesS)));
  const lam = Math.max(0.5, Number(annualFails));
  const T = Math.max(1, Number(repairDays));
  const mu = lam * (T / 365);
  // Exact Poisson CDF F(m) = sum_{k=0}^m e^-mu * mu^k / k!
  let p = Math.exp(-mu);
  let cdfPrev = 0; // F(S-1)
  let cdfS = 0;    // F(S)
  for (let k = 0; k <= S; k++) {
    if (k > 0) p = (p * mu) / k;
    if (k < S) cdfPrev += p;
    cdfS += p;
  }
  const fillRate = S === 0 ? 0 : Math.min(1, cdfPrev);
  const aogRisk = 1 - fillRate;
  const ebo = Math.max(0, mu * (1 - fillRate) - S * (1 - Math.min(1, cdfS)));
  return { mu, fillRate, aogRisk, ebo };
}

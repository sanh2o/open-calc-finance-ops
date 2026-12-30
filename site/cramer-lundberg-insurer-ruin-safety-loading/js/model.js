export function compute({ surplusK, meanClaimK, loadingPct }) {
  const u = Math.max(10, Number(surplusK));
  const mu = Math.max(1, Number(meanClaimK));
  const theta = Math.max(0.001, Number(loadingPct) / 100);
  // Exact Lundberg adjustment coefficient R for exponential claims:
  const R = theta / (mu * (1 + theta));
  const ruinProb = (1 / (1 + theta)) * Math.exp(-R * u);
  const survivalProb = 1 - ruinProb;
  const reserveFor1Pct = Math.log(100 / (1 + theta)) / R;
  return { lundbergR: R, ruinProb, ruinPct: ruinProb * 100, survivalProb, reserveFor1Pct };
}

export function compute({ debtRatio = 0.45, roaPct = 7, wcRatio = 0.20 } = {}) {
  const tlta = Math.max(0.05, Math.min(1.6, Number.isFinite(Number(debtRatio)) ? Number(debtRatio) : 0.45));
  const nita = (Number.isFinite(Number(roaPct)) ? Number(roaPct) : 7) / 100;
  const wcta = Math.max(-0.5, Math.min(0.6, Number.isFinite(Number(wcRatio)) ? Number(wcRatio) : 0.20));
  // Compact Ohlson-style calibrated logit (anchored to Ohlson 1980 key signs & magnitudes)
  const oScore = -5.1 + 6.03 * tlta - 2.37 * nita - 1.43 * wcta;
  const probPct = (1 / (1 + Math.exp(-oScore))) * 100;
  const oddsRatio = Math.exp(oScore);
  return { oScore, probPct, safePct: 100 - probPct, oddsRatio };
}

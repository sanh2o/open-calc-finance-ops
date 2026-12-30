export function compute({ informedPct = 20, valueGapUsd = 20 } = {}) {
  const mu = Math.max(0, Math.min(0.95, (Number(informedPct) || 0) / 100));
  const gap = Math.max(1, Number(valueGapUsd) || 20);
  // Symmetric prior p=0.5, V_H - V_L = gap => Ask - Bid = mu * gap
  const spreadUsd = mu * gap;
  const askOff = 0.5 * spreadUsd;
  const bidOff = -0.5 * spreadUsd;
  return { spreadUsd, askOff, bidOff, infoTaxPct: mu * 100 };
}

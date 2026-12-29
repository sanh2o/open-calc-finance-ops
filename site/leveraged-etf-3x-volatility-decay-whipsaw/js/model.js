export function compute({ leverage, annualVolPct, indexReturnPct }) {
  const L = Math.max(1, Math.min(4, Number(leverage)));
  const sigma = Math.max(0.05, Math.min(1.0, Number(annualVolPct) / 100));
  const R = Math.max(-0.60, Math.min(1.0, Number(indexReturnPct) / 100));
  // Exact Ito identity for daily-rebalanced leveraged ETF over T=1 yr + 1%/yr financing+expense per extra 1x
  const volDragMult = Math.exp(-0.5 * L * (L - 1) * sigma * sigma);
  const feeMult = Math.exp(-0.01 * Math.max(0, L - 1));
  const etfEndMult = Math.pow(1 + R, L) * volDragMult * feeMult;
  const etfReturn = etfEndMult - 1;
  const naiveReturn = L * R;
  const volDecayLoss = 1 - volDragMult;
  const end10k = 10000 * etfEndMult;
  return { etfReturn, naiveReturn, volDecayLoss, end10k };
}

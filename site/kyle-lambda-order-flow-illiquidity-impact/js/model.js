export function compute({ sigmaV, sigmaU, orderM }) {
  const sv = Math.max(0.1, Number(sigmaV)); // fundamental $ std dev
  const su = Math.max(0.5, Number(sigmaU)); // noise order flow $M std dev
  const q = Math.max(0.1, Number(orderM)); // order size $M
  const lambda = sv / (2 * su); // price move per $M order flow
  const priceImpactPct = lambda * q; // % / $ impact
  const informedProfit = 0.5 * sv * su; // E[pi] = 0.5 * sigma_v * sigma_u
  return { lambda, priceImpactPct, informedProfit, depthPerPct: 1 / Math.max(1e-9, lambda) };
}

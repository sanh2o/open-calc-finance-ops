export function compute({ erpPct, volPct, gamma }) {
  const muMinusR = Math.max(0.001, Number(erpPct) / 100);
  const sigma = Math.max(0.05, Number(volPct) / 100);
  const g = Math.max(0.5, Number(gamma));
  const rawWeight = muMinusR / (g * sigma * sigma);
  const weightPct = rawWeight * 100;
  const portExcessPct = rawWeight * muMinusR * 100;
  const portVolPct = rawWeight * sigma * 100;
  return { rawWeight, weightPct, portExcessPct, portVolPct };
}

export function compute({ setupMin, cycleSec, batchSize }) {
  const S = Math.max(1, Number(setupMin));
  const c = Math.max(1, Number(cycleSec));
  const B = Math.max(1, Math.round(Number(batchSize)));
  const runMin = (B * c) / 60;
  const totalMin = S + runMin;
  const uptimeEff = runMin / totalMin;
  const setupLoss = S / totalMin;
  const minBatch90 = Math.ceil((9 * S * 60) / c);
  const unitsPerShift = (480 / totalMin) * B;
  return { uptimeEff, setupLoss, minBatch90, unitsPerShift };
}

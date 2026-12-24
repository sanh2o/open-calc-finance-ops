export function lumpFV(total, eqPct, horizonMo = 24) {
  const rm = Math.pow(1 + eqPct / 100, 1 / 12) - 1;
  return total * Math.pow(1 + rm, horizonMo);
}
export function dcaFV(total, eqPct, dcaMo = 12, cashPct = 0, horizonMo = 24) {
  const rm = Math.pow(1 + eqPct / 100, 1 / 12) - 1;
  const cm = Math.pow(1 + cashPct / 100, 1 / 12) - 1;
  const n = Math.max(1, Math.min(horizonMo, Math.round(dcaMo)));
  const tr = total / n;
  let sum = 0;
  for (let k = 0; k < n; k++) sum += tr * Math.pow(1 + cm, k) * Math.pow(1 + rm, horizonMo - k);
  return sum;
}

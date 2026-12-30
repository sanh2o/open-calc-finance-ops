export function compute({ sigmaM = 1.0, zScore = 2.3263, alphaPct = 99 } = {}) {
  const s = Math.max(0.1, Number.isFinite(Number(sigmaM)) ? Number(sigmaM) : 1.0);
  const z = Math.max(0.5, Number.isFinite(Number(zScore)) ? Number(zScore) : 2.3263);
  const a = Math.max(0.50, Math.min(0.9999, (Number.isFinite(Number(alphaPct)) ? Number(alphaPct) : 99) / 100));
  const tail = 1 - a;
  const phi = Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  const varM = s * z;
  const cvarM = s * (phi / tail);
  const gapPct = ((cvarM - varM) / varM) * 100;
  return { varM, cvarM, extraM: cvarM - varM, gapPct };
}

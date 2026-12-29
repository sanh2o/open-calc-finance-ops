export function compute({ numStocks, avgCorr, stockVolPct }) {
  const N = Math.max(1, Math.round(Number(numStocks)));
  const rho = Math.max(0, Math.min(0.95, Number(avgCorr)));
  const sig = Math.max(0.05, Number(stockVolPct) / 100);
  const portVarRatio = (1 / N) + (1 - 1 / N) * rho;
  const portVol = sig * Math.sqrt(portVarRatio);
  const sysFloorVol = sig * Math.sqrt(rho);
  const idioRemovedPct = 1 - 1 / N;
  const excessVol = portVol - sysFloorVol;
  return { portVol, sysFloorVol, idioRemovedPct, excessVol };
}

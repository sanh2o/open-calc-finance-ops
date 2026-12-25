export function impactBps(pctAdv, dailyVol, yConst = 0.7) {
  return yConst * dailyVol * Math.sqrt(Math.max(0, pctAdv)) * 10000;
}
export function linearImpactBps(pctAdv, dailyVol, yConst = 0.7) {
  return yConst * dailyVol * (Math.max(0, pctAdv) / 0.1) * Math.sqrt(0.1) * 10000;
}

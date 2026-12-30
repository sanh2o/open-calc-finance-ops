export function compute({ betaMkt = 1.1, betaInf = 0.8, betaCred = 1.2 } = {}) {
  const bM = Number(betaMkt) || 0;
  const bI = Number(betaInf) || 0;
  const bC = Number(betaCred) || 0;
  const rf = 4.0, premM = 6.0, premI = -2.0, premC = 3.0;
  const capmPct = rf + bM * premM;
  const aptPct = rf + bM * premM + bI * premI + bC * premC;
  const gapPp = aptPct - capmPct;
  return { aptPct, capmPct, gapPp: gapPp === 0 ? 0 : gapPp, macroPrem: bI * premI + bC * premC };
}

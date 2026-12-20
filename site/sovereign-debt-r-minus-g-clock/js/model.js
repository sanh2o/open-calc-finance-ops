export function debtStep(dPct, rPct, gPct, pbPct = 0) {
  const r = rPct / 100, g = gPct / 100;
  const reqPrimaryBal = ((r - g) / (1 + g)) * dPct;
  const delta1Yr = reqPrimaryBal - pbPct;
  return { dPct, rPct, gPct, reqPrimaryBal, delta1Yr, selfHealing: r < g };
}
export function project10Yr(dPct, rPct, gPct, pbPct = 0) {
  let d = dPct;
  const path = [d];
  for (let y = 1; y <= 10; y++) {
    d = d + debtStep(d, rPct, gPct, pbPct).delta1Yr;
    path.push(d);
  }
  return path;
}

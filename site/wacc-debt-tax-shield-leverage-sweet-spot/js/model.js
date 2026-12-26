export function creditSpreadPct(dFrac) {
  // Stylized rising credit spread: 0.5% flat at low D/V, exponential past 45%
  return 0.5 + 0.25 * Math.exp(4.8 * dFrac) - 0.25;
}
export function waccBreakdown(dPct, rf = 4.0, erp = 5.5, betaU = 0.9, taxPct = 25) {
  const wd = Math.min(0.9, Math.max(0, dPct / 100));
  const we = 1 - wd;
  const tau = taxPct / 100;
  const de = wd / Math.max(0.05, we);
  const betaL = betaU * (1 + (1 - tau) * de);
  const re = rf + betaL * erp;
  const rd = rf + creditSpreadPct(wd);
  const rdAfter = rd * (1 - tau);
  const wacc = we * re + wd * rdAfter;
  return { wd, we, betaL, re, rd, rdAfter, wacc };
}

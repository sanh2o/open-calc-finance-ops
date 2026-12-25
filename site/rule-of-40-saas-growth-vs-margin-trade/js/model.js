export function ruleOf40(growthPct, marginPct) {
  return growthPct + marginPct;
}
export function revenueAfterYears(r0, growthPct, years) {
  return r0 * Math.pow(1 + growthPct / 100, years);
}
export function cumFcf(r0, growthPct, marginPct, years) {
  let tot = 0, r = r0;
  for (let y = 1; y <= years; y++) { r *= 1 + growthPct / 100; tot += r * (marginPct / 100); }
  return tot;
}

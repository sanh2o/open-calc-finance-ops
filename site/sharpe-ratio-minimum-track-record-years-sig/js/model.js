export function minYearsForSharpe(sr, z = 1.64485) {
  // Normal approx: SE(SR) = sqrt((1 + 0.5*SR^2) / T)
  const s = Math.max(0.05, sr);
  return (1 + 0.5 * s * s) * Math.pow(z / s, 2);
}
export function sharpeTStat(sr, years) {
  return sr * Math.sqrt(Math.max(0, years) / (1 + 0.5 * sr * sr));
}

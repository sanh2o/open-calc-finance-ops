export function halfLife(cpiPct) {
  const r = Math.max(0.001, cpiPct / 100);
  const yrs = Math.log(2) / Math.log(1 + r);
  const months = yrs * 12;
  const pctLeft5Yr = (1 / Math.pow(1 + r, 5)) * 100;
  return { cpiPct, yrs, months, pctLeft5Yr };
}

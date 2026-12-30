export function compute({ hlPct = 2.0, ocPct = 0.8 } = {}) {
  const hl = Math.max(0.002, (Number(hlPct) || 2) / 100);
  const oc = Math.min(hl, Math.max(0, (Number(ocPct) || 0) / 100));
  const c2cAnnPct = oc * Math.sqrt(252) * 100;
  // Exact Parkinson variance: (ln(H/L))^2 / (4*ln(2))
  const parkVar = (hl * hl) / (4 * Math.log(2));
  const parkAnnPct = Math.sqrt(parkVar * 252) * 100;
  // Exact Garman-Klass variance: 0.5*(ln(H/L))^2 - (2*ln(2)-1)*(ln(C/O))^2
  const gkVar = Math.max(0, 0.5 * hl * hl - (2 * Math.log(2) - 1) * oc * oc);
  const gkAnnPct = Math.sqrt(gkVar * 252) * 100;
  return { c2cAnnPct, parkAnnPct, gkAnnPct, effRatio: 7.4 };
}

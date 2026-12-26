export function varianceDragPct(sigPct) {
  const s = sigPct / 100;
  return 0.5 * s * s * 100;
}
export function approxCagrPct(muPct, sigPct) {
  return muPct - varianceDragPct(sigPct);
}
export function exactTwoStepReturnPct(xPct) {
  const x = xPct / 100;
  return ((1 + x) * (1 - x) - 1) * 100;
}

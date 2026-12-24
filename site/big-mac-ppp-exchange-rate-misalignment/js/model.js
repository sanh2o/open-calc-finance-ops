export function pppGapPct(localUsd, usUsd = 5.69) {
  return ((localUsd / Math.max(0.5, usUsd)) - 1) * 100;
}
export function burgersFor100(localUsd) {
  return 100 / Math.max(0.5, localUsd);
}

// F quoted as domestic per 1 foreign unit
export function forwardRate(spot, iDom, iFor, years = 1) {
  return spot * Math.pow((1 + iDom) / (1 + iFor), years);
}
export function forwardPremPct(iDom, iFor) {
  return ((1 + iDom) / (1 + iFor) - 1) * 100;
}

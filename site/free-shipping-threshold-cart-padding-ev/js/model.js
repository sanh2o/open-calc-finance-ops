export function netGain(fillerPrice, shipFee, valueFrac) {
  return shipFee - (1 - Math.max(0, Math.min(1, valueFrac))) * fillerPrice;
}
export function breakEvenValue(fillerPrice, shipFee) {
  return fillerPrice <= shipFee ? 0 : 1 - shipFee / fillerPrice;
}

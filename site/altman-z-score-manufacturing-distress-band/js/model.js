export function compute({ wcTa, reTa, ebitTa, mveTl, salesTa }) {
  const x1 = Number(wcTa), x2 = Number(reTa), x3 = Number(ebitTa), x4 = Number(mveTl), x5 = Number(salesTa);
  const zScore = 1.2 * x1 + 1.4 * x2 + 3.3 * x3 + 0.6 * x4 + 1.0 * x5;
  const ebitContrib = 3.3 * x3;
  const zone = zScore > 2.99 ? 'Safe' : (zScore >= 1.81 ? 'Grey' : 'Distress');
  const marginToDistress = zScore - 1.81;
  return { zScore, ebitContrib, zone, marginToDistress };
}

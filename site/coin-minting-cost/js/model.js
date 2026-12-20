export function coinEconomics(coin, { metalShock = 1.0, lifeYrs = 25, noteCost = 1.0, noteLifeYrs = 1.5 } = {}) {
  const nonMetal = Math.max(0, coin.mint_cost - coin.metal_cost);
  const adjCost = nonMetal + coin.metal_cost * metalShock;
  const seigniorage = coin.face - adjCost;
  const costRatio = adjCost / coin.face;
  const coinAnnualCost = adjCost / Math.max(1, lifeYrs);
  const noteAnnualCost = noteCost / Math.max(0.25, noteLifeYrs);
  return { adjCost, seigniorage, costRatio, negative: seigniorage < 0, meltRatio: (coin.metal_cost * metalShock) / coin.face, coinAnnualCost, noteAnnualCost, beatsNote: coinAnnualCost < noteAnnualCost };
}

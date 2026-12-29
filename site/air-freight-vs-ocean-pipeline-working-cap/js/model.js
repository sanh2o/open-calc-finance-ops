export function compute({ cargoValuePerKg, oceanDays, annualCarryPct }) {
  const V = Math.max(5, Number(cargoValuePerKg));
  const dSea = Math.max(10, Math.min(75, Number(oceanDays)));
  const dAir = 3;
  const r = Math.max(0.05, Math.min(0.80, Number(annualCarryPct) / 100));
  const airFreight = 5.50, seaFreight = 0.35;
  const airCarry = V * r * (dAir / 365);
  const seaCarry = V * r * (dSea / 365);
  const airTotalPerKg = airFreight + airCarry;
  const seaTotalPerKg = seaFreight + seaCarry;
  const airAdvantagePerKg = seaTotalPerKg - airTotalPerKg;
  const breakevenValPerKg = (airFreight - seaFreight) / (r * ((dSea - dAir) / 365));
  return { airTotalPerKg, seaTotalPerKg, airAdvantagePerKg, breakevenValPerKg, seaCarry };
}

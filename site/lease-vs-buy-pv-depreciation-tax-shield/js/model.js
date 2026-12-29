export function compute({ priceK, leaseYrK, salvageK, years, taxPct, debtPct }) {
  const P = Math.max(10, Number(priceK));
  const L = Math.max(1, Number(leaseYrK));
  const S = Math.max(0, Number(salvageK));
  const N = Math.max(2, Math.round(Number(years)));
  const t = Math.max(0, Math.min(0.5, Number(taxPct) / 100));
  const rAfter = Math.max(0.005, (Number(debtPct) / 100) * (1 - t));
  const annFactor = (1 - Math.pow(1 + rAfter, -N)) / rAfter;
  // PV cost of buying = P - PV(dep tax shield) - PV(after-tax salvage)
  const depAnnual = (P - S) / N;
  const pvDepShield = depAnnual * t * annFactor;
  const pvSalvage = S / Math.pow(1 + rAfter, N);
  const pvBuyCost = P - pvDepShield - pvSalvage;
  // PV cost of leasing = PV(L * (1 - t))
  const pvLeaseCost = L * (1 - t) * annFactor;
  const nalK = pvBuyCost - pvLeaseCost; // positive => lease beats buy
  return { pvBuyCost, pvLeaseCost, nalK, pvDepShield };
}

export function compute({ invM, inflPct, taxPct }) {
  const inv = Math.max(0.5, Number(invM));
  const inf = Number(inflPct) / 100;
  const tax = Math.max(0, Math.min(0.5, Number(taxPct) / 100));
  const phantomProfitM = inv * inf;
  const extraCashTaxM = phantomProfitM * tax;
  const replacementCostM = inv * (1 + inf);
  const taxDrainPctInv = extraCashTaxM / inv;
  return { phantomProfitM, extraCashTaxM, replacementCostM, taxDrainPctInv };
}

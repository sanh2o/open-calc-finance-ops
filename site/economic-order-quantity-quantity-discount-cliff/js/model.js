export function compute({ demandYr, unitPrice, orderFee, holdPct, breakQty, discPct }) {
  const D = Math.max(100, Number(demandYr));
  const P = Math.max(1, Number(unitPrice));
  const S = Math.max(5, Number(orderFee));
  const h = Math.max(0.05, Number(holdPct) / 100);
  const Qb = Math.max(50, Number(breakQty));
  const d = Math.max(0, Math.min(0.4, Number(discPct) / 100));
  const eoq = Math.sqrt((2 * D * S) / (P * h));
  const costEoq = D * P + (D / eoq) * S + (eoq / 2) * P * h;
  const Pd = P * (1 - d);
  const qDisc = Math.max(Qb, Math.sqrt((2 * D * S) / (Pd * h)));
  const costBreak = D * Pd + (D / qDisc) * S + (qDisc / 2) * Pd * h;
  const annualSaving = costEoq - costBreak;
  return { eoq, costEoq, costBreak, annualSaving, takeBulk: annualSaving > 0 ? 1 : 0 };
}

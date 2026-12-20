export function calcEmi(principal, annualRatePct, months) {
  const r = annualRatePct / 100 / 12;
  if (r <= 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}
export function remainingMonths(balance, emi, annualRatePct) {
  const r = annualRatePct / 100 / 12;
  if (r <= 0) return balance / emi;
  const ratio = (balance * r) / emi;
  if (ratio >= 1) return Infinity; // negative amortization!
  return -Math.log(1 - ratio) / Math.log(1 + r);
}
export function tenureCreep({ principal = 5000000, years = 20, r0Pct = 6.7, hikeBps = 250, elapsedMonths = 12, extraEmiPct = 0 } = {}) {
  const n0 = years * 12;
  const emi0 = calcEmi(principal, r0Pct, n0);
  const r0 = r0Pct / 100 / 12;
  let bal = principal;
  let paidIntBefore = 0;
  for (let i = 0; i < Math.min(elapsedMonths, n0); i++) {
    const interest = bal * r0;
    paidIntBefore += interest;
    bal -= (emi0 - interest);
  }
  const baseRemMonths = n0 - elapsedMonths;
  const baseTotalInt = paidIntBefore + (emi0 * baseRemMonths - bal);

  const rNewPct = r0Pct + hikeBps / 100;
  const emiNew = emi0 * (1 + extraEmiPct / 100);
  const remNew = remainingMonths(bal, emiNew, rNewPct);
  const negAmort = !Number.isFinite(remNew);
  const addedMonths = negAmort ? Infinity : remNew - baseRemMonths;
  const addedYears = negAmort ? Infinity : addedMonths / 12;
  const newTotalInt = negAmort ? Infinity : paidIntBefore + (emiNew * remNew - bal);
  const extraInterest = negAmort ? Infinity : newTotalInt - baseTotalInt;
  const hikeCutoffBps = ((emiNew / Math.max(1, bal)) * 12 * 100 - r0Pct) * 100;
  return { emi0, emiNew, balance: bal, rNewPct, baseRemMonths, remNew, negAmort, addedMonths, addedYears, baseTotalInt, newTotalInt, extraInterest, hikeCutoffBps };
}

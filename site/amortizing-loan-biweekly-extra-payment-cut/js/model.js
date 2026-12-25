export function monthlyPayment(principal, annualRate, years = 30) {
  const r = annualRate / 12, n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}
export function simulateLoan(principal, annualRate, years = 30, extraFrac = 0) {
  const pmt = monthlyPayment(principal, annualRate, years);
  const actual = pmt * (1 + extraFrac);
  const r = annualRate / 12;
  let bal = principal, totInt = 0, months = 0;
  while (bal > 0.01 && months < 1200) {
    const interest = bal * r;
    const prin = Math.min(bal, actual - interest);
    if (prin <= 0) break;
    bal -= prin;
    totInt += interest;
    months++;
  }
  return { pmt, months, years: months / 12, totalInterest: totInt };
}

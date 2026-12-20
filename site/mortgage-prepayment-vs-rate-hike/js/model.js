export function amortize(principal, ratePct, baseYears = 20, extraEmisYr = 0) {
  const r = ratePct / 100 / 12;
  const n = baseYears * 12;
  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  let bal = principal, months = 0, totalInt = 0;
  while (bal > 0.01 && months < 600) {
    months++;
    const interest = bal * r;
    totalInt += interest;
    let pay = emi + (months % 12 === 0 ? extraEmisYr * emi : 0);
    if (pay > bal + interest) pay = bal + interest;
    bal -= (pay - interest);
  }
  return { emi, months, yrs: months / 12, yrsSaved: baseYears - months / 12, totalInt };
}

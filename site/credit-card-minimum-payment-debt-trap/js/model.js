export function simPayoff(balance, apr, mode = 'pct', val = 0.02, floor = 25) {
  let b = Math.max(0, balance), r = apr / 12, intSum = 0, mo = 0;
  const curve = [b];
  while (b > 0.01 && mo < 360) {
    const interest = b * r;
    const rawPay = mode === 'pct' ? Math.max(floor, b * val) : val;
    const pay = Math.min(b + interest, rawPay);
    if (pay <= interest + 0.001 && mode === 'fix') return { months: 360, interest: intSum, curve };
    b = Math.max(0, b + interest - pay);
    intSum += interest;
    mo++;
    curve.push(b);
  }
  return { months: mo, interest: intSum, curve };
}

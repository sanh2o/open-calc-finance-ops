function fact(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
export function erlangC(a, c) {
  if (c <= a) return 1.0;
  let sum = 0;
  for (let k = 0; k < c; k++) sum += Math.pow(a, k) / fact(k);
  const last = (Math.pow(a, c) / fact(c)) * (c / (c - a));
  return last / (sum + last);
}
export function avgWaitSec(a, c, ahtSec = 180) {
  if (c <= a) return Infinity;
  return erlangC(a, c) * (ahtSec / (c - a));
}
export function slaPct(a, c, ahtSec = 180, targetSec = 20) {
  if (c <= a) return 0;
  const ec = erlangC(a, c);
  return 1 - ec * Math.exp(-((c - a) * targetSec) / ahtSec);
}

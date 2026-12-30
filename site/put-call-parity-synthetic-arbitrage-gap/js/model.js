export function compute({ spot = 100, strike = 100, call = 10, put = 5.12, rPct = 5, years = 1 } = {}) {
  const S = Math.max(1, Number.isFinite(Number(spot)) ? Number(spot) : 100);
  const K = Math.max(1, Number.isFinite(Number(strike)) ? Number(strike) : 100);
  const C = Math.max(0, Number.isFinite(Number(call)) ? Number(call) : 10);
  const P = Math.max(0, Number.isFinite(Number(put)) ? Number(put) : 5.12);
  const r = Math.max(0, (Number.isFinite(Number(rPct)) ? Number(rPct) : 5) / 100);
  const T = Math.max(0.05, Number.isFinite(Number(years)) ? Number(years) : 1);
  const pvStrike = K * Math.exp(-r * T);
  const theoryDiff = S - pvStrike;
  const marketDiff = C - P;
  const arbGap = marketDiff - theoryDiff;
  return { pvStrike, theoryDiff, marketDiff, arbGap, absGap: Math.abs(arbGap) };
}

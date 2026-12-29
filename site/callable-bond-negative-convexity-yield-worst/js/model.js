export function compute({ couponPct, marketYieldPct, yearsToCall }) {
  const c = Math.max(1.0, Math.min(12.0, Number(couponPct))) / 100;
  const y = Math.max(0.5, Math.min(14.0, Number(marketYieldPct))) / 100;
  const tCall = Math.max(1, Math.min(18, Number(yearsToCall)));
  const tMat = 20;
  const pvBond = (yrs) => {
    const n = Math.round(yrs * 2);
    const r = y / 2;
    const pmt = 1000 * (c / 2);
    const disc = Math.pow(1 + r, -n);
    return pmt * (1 - disc) / r + 1000 * disc;
  };
  const nonCallPrice = pvBond(tMat);
  const callPrice = pvBond(tCall);
  // Rational issuer calls at par when market yield < coupon (callPrice < nonCallPrice)
  const callablePrice = Math.min(nonCallPrice, callPrice);
  const upsideLostUsd = Math.max(0, nonCallPrice - callablePrice);
  const callableGainPct = (callablePrice - 1000) / 1000;
  const nonCallGainPct = (nonCallPrice - 1000) / 1000;
  return { nonCallPrice, callablePrice, upsideLostUsd, callableGainPct, nonCallGainPct };
}

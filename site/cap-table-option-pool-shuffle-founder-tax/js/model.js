export function compute({ headlinePreM, raiseM, poolPct }) {
  const pre = Math.max(1, Number(headlinePreM));
  const raise = Math.max(0.5, Number(raiseM));
  const pool = Math.max(0, Math.min(35, Number(poolPct))) / 100;
  const postM = pre + raise;
  const invShare = raise / postM;
  // Pre-money option pool shuffle: pool% of POST-money carved entirely from pre-money founders
  const effFounderPreM = pre - pool * postM;
  const valHaircutFrac = 1 - effFounderPreM / pre;
  const founderPrePoolShare = Math.max(0, 1 - invShare - pool);
  // Fair post-money pool: founders and investors dilute proportionally
  const founderPostPoolShare = (1 - invShare) * (1 - pool);
  const shuffleLossPts = founderPostPoolShare - founderPrePoolShare;
  const exit100mLossUsd = shuffleLossPts * 100000000;
  return { postM, effFounderPreM, valHaircutFrac, founderPrePoolShare, founderPostPoolShare, shuffleLossPts, exit100mLossUsd };
}

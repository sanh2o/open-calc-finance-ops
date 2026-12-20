export function netTransfer(d, { mdrPct = d.mdr_pct, rewardsPct = d.rewards_pct, pass = d.pass_through } = {}) {
  const retailLiftPct = mdrPct * d.card_share * pass;
  const cashNetUsd = -(d.annual_spend_usd * (retailLiftPct / 100));
  const cardNetUsd = d.annual_spend_usd * ((rewardsPct - retailLiftPct) / 100);
  const gapUsd = cardNetUsd - cashNetUsd;
  return { retailLiftPct, cashNetUsd, cardNetUsd, gapUsd };
}

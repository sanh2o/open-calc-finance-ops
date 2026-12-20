export function railCost(r, ticketUsd = 50) {
  const userUsd = ticketUsd * (r.user_pct / 100);
  const merchUsd = ticketUsd * (r.merch_pct / 100);
  const totalUsd = userUsd + merchUsd + r.gov_usd;
  const totalPct = (totalUsd / Math.max(1, ticketUsd)) * 100;
  return { ...r, userUsd, merchUsd, totalUsd, totalPct };
}

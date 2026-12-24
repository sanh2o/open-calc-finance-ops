export function freemiumStats(totalPlayers, whaleShare = 0.004, whaleSpend = 250) {
  const freeRev = 0;
  const minnowRev = totalPlayers * 0.025 * 5;
  const dolphinRev = totalPlayers * 0.011 * 35;
  const whaleRev = totalPlayers * whaleShare * whaleSpend;
  const total = freeRev + minnowRev + dolphinRev + whaleRev;
  return { total, arpu: total / totalPlayers, whaleRev, whalePct: total > 0 ? whaleRev / total : 0, minnowRev, dolphinRev };
}

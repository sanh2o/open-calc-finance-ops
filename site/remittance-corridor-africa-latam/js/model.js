export function sendCost(c, amtUsd = 200) {
  const totalUsd = c.flat_usd + amtUsd * (c.fx_pct / 100);
  const totalPct = (totalUsd / Math.max(1, amtUsd)) * 100;
  const vsSdg = totalPct / 3.0;
  return { ...c, amtUsd, totalUsd, totalPct, vsSdg };
}

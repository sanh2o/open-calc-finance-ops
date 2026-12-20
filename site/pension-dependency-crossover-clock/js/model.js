export function paygTax(c, { replacePct = 50.0 } = {}) {
  const taxPct = replacePct / Math.max(0.5, c.ratio_2025);
  const taxAt2Pct = replacePct / 2.0;
  return { ...c, taxPct, taxAt2Pct, alreadyBelow2: c.ratio_2025 < 2.0 };
}

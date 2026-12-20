export function computeRatios(series) {
  return series.map((r, i) => ({
    ...r,
    ratioPct: (r.cic_lcr / r.gdp_lcr) * 100,
    yoyPct: i > 0 ? ((r.cic_lcr - series[i - 1].cic_lcr) / series[i - 1].cic_lcr) * 100 : null,
  }));
}
export function summaryStats(series) {
  const rows = computeRatios(series);
  const fy16 = rows.find((r) => r.fy === 'FY16');
  const fy17 = rows.find((r) => r.fy === 'FY17');
  const fy21 = rows.find((r) => r.fy === 'FY21');
  const latest = rows[rows.length - 1];
  return {
    rows,
    fy16Ratio: fy16.ratioPct,
    fy17Ratio: fy17.ratioPct,
    fy21Peak: fy21.ratioPct,
    latestRatio: latest.ratioPct,
    nominalMultVsFy16: latest.cic_lcr / fy16.cic_lcr,
  };
}

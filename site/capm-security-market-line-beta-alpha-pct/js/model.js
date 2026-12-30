export function compute({ beta = 1.8, actualPct = 15.0, rfPct = 4.0, erpPct = 6.0 } = {}) {
  const b = Number.isFinite(Number(beta)) ? Number(beta) : 1.8;
  const act = Number.isFinite(Number(actualPct)) ? Number(actualPct) : 15.0;
  const rf = Number.isFinite(Number(rfPct)) ? Number(rfPct) : 4.0;
  const erp = Number.isFinite(Number(erpPct)) ? Number(erpPct) : 6.0;
  const reqPct = rf + b * erp;
  const alphaPp = act - reqPct;
  const riskPremPct = b * erp;
  return { reqPct, alphaPp, riskPremPct, beatSml: alphaPp > 1e-12 ? 1 : 0 };
}

export function compute({ safeRaisedM, valCapM, discountPct, seriesAPreM }) {
  const raised = Math.max(0.1, Number(safeRaisedM));
  const cap = Math.max(1.0, Number(valCapM));
  const disc = Math.max(0, Math.min(45, Number(discountPct))) / 100;
  const preA = Math.max(2.0, Number(seriesAPreM));
  const discountValM = preA * (1 - disc);
  const effectiveValM = Math.min(cap, discountValM);
  const crossoverValM = cap / Math.max(0.1, 1 - disc);
  const safeShare = Math.min(0.85, raised / effectiveValM);
  const founderRetainedPreA = Math.max(0, 1 - safeShare);
  const safePaperMultiple = preA / effectiveValM;
  return { effectiveValM, crossoverValM, safeShare, founderRetainedPreA, safePaperMultiple };
}

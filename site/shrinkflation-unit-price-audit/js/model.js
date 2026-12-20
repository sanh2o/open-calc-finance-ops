export function hiddenInflation(w0, w1, p0 = 100, p1 = 100) {
  const nominalPct = ((p1 / p0) - 1) * 100;
  const effPct = ((p1 / w1) / (p0 / w0) - 1) * 100;
  const weightCutPct = ((w0 - w1) / w0) * 100;
  const hiddenGapPp = effPct - nominalPct;
  return { nominalPct, effPct, weightCutPct, hiddenGapPp };
}

export function compute({ ic, breadth, tc, tePct }) {
  const IC = Math.max(0, Math.min(0.5, Number(ic)));
  const BR = Math.max(1, Number(breadth));
  const TC = Math.max(0.1, Math.min(1.0, Number(tc)));
  const TE = Math.max(0.5, Number(tePct));
  const idealIR = IC * Math.sqrt(BR);
  const realizedIR = TC * idealIR;
  const expectedAlphaPct = realizedIR * TE;
  const winProb = 0.5 + IC / 2;
  return { idealIR, realizedIR, expectedAlphaPct, winProb };
}

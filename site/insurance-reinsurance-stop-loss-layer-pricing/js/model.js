export function compute({ attachM, limitM, paretoAlpha }) {
  const xm = 10; // $10M catastrophe reporting threshold, lambda = 1 event/yr >= $10M
  const A = Math.max(xm, Number(attachM));
  const L = Math.max(1, Number(limitM));
  const alpha = Math.max(1.05, Number(paretoAlpha));
  const attachProb = Math.pow(xm / A, alpha);
  const exhaustProb = Math.pow(xm / (A + L), alpha);
  // Exact integral from A to A+L of (xm/x)^alpha dx
  const expectedLossM = (Math.pow(xm, alpha) / (alpha - 1)) * (Math.pow(A, 1 - alpha) - Math.pow(A + L, 1 - alpha));
  const pureRol = expectedLossM / L;
  return { attachProb, exhaustProb, expectedLossM, pureRol };
}

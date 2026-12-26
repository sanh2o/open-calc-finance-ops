export function normalPdf(z) {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}
export function normalEsFromVar(alpha, zVar) {
  return normalPdf(zVar) / Math.max(1e-9, 1 - alpha);
}
export function paretoEsOverVar(tailAlpha) {
  // For Pareto tail P(X>x) ~ x^(-tailAlpha), ES / VaR = tailAlpha / (tailAlpha - 1)
  return tailAlpha <= 1 ? Infinity : tailAlpha / (tailAlpha - 1);
}

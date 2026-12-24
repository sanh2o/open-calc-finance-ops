export function paretoShare(topFrac, alpha = 1.160964) {
  const a = Math.max(1.01, alpha);
  return Math.pow(Math.max(1e-6, Math.min(1, topFrac)), (a - 1) / a);
}

export function buyerMatchProb(sellers, pCompat = 0.04) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, pCompat)), Math.max(0, sellers));
}
export function expectedMatches(buyers, sellers, pCompat = 0.04) {
  // Symmetric bipartite cap approximation using urn-ball fill
  const bProb = buyerMatchProb(sellers, pCompat);
  const sProb = buyerMatchProb(buyers, pCompat);
  return Math.min(buyers * bProb, sellers * sProb);
}
export function fillRate(buyers, sellers, pCompat = 0.04) {
  return buyers > 0 ? expectedMatches(buyers, sellers, pCompat) / buyers : 0;
}

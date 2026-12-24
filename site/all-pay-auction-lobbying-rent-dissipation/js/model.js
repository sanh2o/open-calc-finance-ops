export function allPayCdf(bid, prize = 100, n = 2) {
  if (bid <= 0) return 0;
  if (bid >= prize) return 1;
  return Math.pow(bid / prize, 1 / Math.max(1, n - 1));
}
export function expectedBid(prize = 100, n = 2) { return prize / Math.max(1, n); }
export function totalSpent(prize = 100, n = 2) { return expectedBid(prize, n) * Math.max(1, n); }

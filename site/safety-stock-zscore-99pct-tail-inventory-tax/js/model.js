export function safetyStock(z, dailySd, leadDays) {
  return z * dailySd * Math.sqrt(Math.max(0.1, leadDays));
}
export function poolingRatio(nWarehouses) {
  return 1 / Math.sqrt(Math.max(1, nWarehouses));
}

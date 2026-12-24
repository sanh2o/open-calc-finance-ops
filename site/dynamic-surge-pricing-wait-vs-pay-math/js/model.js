export function impliedVotHr(baseFare, surgeMult, waitMin) {
  const extra = Math.max(0, (surgeMult - 1) * baseFare);
  return extra / (Math.max(1, waitMin) / 60);
}

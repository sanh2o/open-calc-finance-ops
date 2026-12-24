export function voteShareA(a, b = 75) {
  if (a === b) return 50;
  return a < b ? (a + b) / 2 : 100 - (a + b) / 2;
}

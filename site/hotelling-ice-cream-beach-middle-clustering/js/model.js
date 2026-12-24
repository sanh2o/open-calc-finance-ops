export function avgWalk(a, b) {
  const x = Math.min(a, b), y = Math.max(a, b), m = (x + y) / 2;
  const tri = (l, r, p) => {
    let s = 0;
    if (p <= l) s = ((r - p) ** 2 - (l - p) ** 2) / 2;
    else if (p >= r) s = ((p - l) ** 2 - (p - r) ** 2) / 2;
    else s = ((p - l) ** 2 + (r - p) ** 2) / 2;
    return s;
  };
  return (tri(0, m, x) + tri(m, 100, y)) / 100;
}
export function shareA(a, b) {
  if (a === b) return 50;
  return a < b ? (a + b) / 2 : 100 - (a + b) / 2;
}

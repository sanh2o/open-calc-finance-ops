function makespan(jobs) {
  let tA = 0, tB = 0;
  for (const [a, b] of jobs) {
    tA += a;
    tB = Math.max(tA, tB) + b;
  }
  return tB;
}
export function compute({ scaleA = 1.0, scaleB = 1.0 } = {}) {
  const sA = Math.max(0.3, Number.isFinite(Number(scaleA)) ? Number(scaleA) : 1.0);
  const sB = Math.max(0.3, Number.isFinite(Number(scaleB)) ? Number(scaleB) : 1.0);
  const base = [[2, 7], [6, 1], [4, 5], [8, 3], [5, 6]].map(([a, b]) => [a * sA, b * sB]);
  const left = base.filter(([a, b]) => a <= b).sort((x, y) => x[0] - y[0]);
  const right = base.filter(([a, b]) => a > b).sort((x, y) => y[1] - x[1]);
  const optSeq = [...left, ...right];
  const revSeq = [...optSeq].reverse();
  const optMs = makespan(optSeq);
  const worstMs = makespan(revSeq);
  const savedHrs = worstMs - optMs;
  return { optMs, worstMs, savedHrs, savedPct: (savedHrs / worstMs) * 100 };
}

export function compute({ baseYieldPct, shockBps, spreadYr }) {
  const y0 = Math.max(0.005, Number(baseYieldPct) / 100);
  const dy = Number(shockBps) / 10000;
  const y1 = Math.max(0.0005, y0 + dy);
  const delta = Math.max(0, Math.min(9.5, Number(spreadYr)));
  const T = 10;
  const ratio = (1 + y0) / (1 + y1);
  const bulletRet = Math.pow(ratio, T) - 1;
  const barbellRet = 0.5 * (Math.pow(ratio, T - delta) + Math.pow(ratio, T + delta)) - 1;
  const edgeBps = (barbellRet - bulletRet) * 10000;
  const convDiff = (delta * delta) / ((1 + y0) * (1 + y0));
  return { bulletRet, barbellRet, edgeBps, convDiff };
}

export function compute({ negCov = 0.04, price = 100 } = {}) {
  const nc = Math.max(0, Number(negCov) || 0);
  const p = Math.max(1, Number(price) || 100);
  const spreadUsd = 2 * Math.sqrt(nc);
  const spreadBps = (spreadUsd / p) * 10000;
  const halfSpreadUsd = spreadUsd / 2;
  return { spreadUsd, halfSpreadUsd, spreadBps, varBounce: 0.5 * spreadUsd * spreadUsd };
}

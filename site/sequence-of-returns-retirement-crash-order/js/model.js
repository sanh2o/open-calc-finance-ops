export function simSeq(startBal, withdraw, returnsPct) {
  let bal = startBal;
  const path = [bal];
  for (const r of returnsPct) {
    bal = Math.max(0, (bal - withdraw) * (1 + r / 100));
    path.push(bal);
  }
  return path;
}

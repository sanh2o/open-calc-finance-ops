export function simulateRetirement(startBal, annualDraw, returns) {
  let bal = startBal;
  const traj = [bal];
  for (const r of returns) {
    bal = Math.max(0, bal * (1 + r) - annualDraw);
    traj.push(bal);
  }
  return { finalBal: bal, traj };
}
export function compoundNoDraw(startBal, returns) {
  return returns.reduce((b, r) => b * (1 + r), startBal);
}

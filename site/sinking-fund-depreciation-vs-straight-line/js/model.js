export function compute({ targetK, years, ratePct }) {
  const FV = Math.max(10, Number(targetK));
  const n = Math.max(1, Math.round(Number(years)));
  const r = Math.max(0, Number(ratePct) / 100);
  const straightAnnualK = FV / n;
  const sinkingAnnualK = r < 1e-9 ? straightAnnualK : (FV * r) / (Math.pow(1 + r, n) - 1);
  const totalDepositedK = sinkingAnnualK * n;
  const interestEarnedK = FV - totalDepositedK;
  const savingsPct = interestEarnedK / FV;
  return { straightAnnualK, sinkingAnnualK, totalDepositedK, interestEarnedK, savingsPct };
}

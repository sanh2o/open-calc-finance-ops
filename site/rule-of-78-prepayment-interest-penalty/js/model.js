export function compute({ termMonths, payoffMonth, aprPct }) {
  const P = 10000;
  const N = Math.max(6, Math.round(Number(termMonths)));
  const k = Math.max(1, Math.min(N, Math.round(Number(payoffMonth))));
  const r = Math.max(0.001, Number(aprPct) / 100) / 12;
  const powN = Math.pow(1 + r, N);
  const powK = Math.pow(1 + r, k);
  const pmt = P * (r * powN) / (powN - 1);
  const totalInterest = pmt * N - P;
  // Rule of 78s interest charged through month k
  const sumN = (N * (N + 1)) / 2;
  const rem = N - k;
  const sumRem = (rem * (rem + 1)) / 2;
  const rule78Share = 1 - sumRem / sumN;
  const rule78Int = totalInterest * rule78Share;
  // Exact actuarial cumulative interest through month k
  const balK = P * (powN - powK) / (powN - 1);
  const actInt = pmt * k - (P - balK);
  const actShare = actInt / totalInterest;
  const penaltyUsd = Math.max(0, rule78Int - actInt);
  return { rule78Share, actShare, rule78Int, penaltyUsd };
}

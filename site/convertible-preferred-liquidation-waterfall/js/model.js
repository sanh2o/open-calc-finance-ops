export function compute({ exitM, invM, invPct, prefMult, participating }) {
  const E = Math.max(0, Number(exitM));
  const I = Math.max(0, Number(invM));
  const s = Math.max(0.01, Math.min(0.95, Number(invPct) / 100));
  const mult = Math.max(1, Number(prefMult));
  const isPart = Number(participating) >= 0.5;
  const prefCap = I * mult;
  let invPayout;
  if (isPart) {
    const prefPaid = Math.min(E, prefCap);
    invPayout = prefPaid + s * Math.max(0, E - prefPaid);
  } else {
    // Non-participating: investor chooses max(pref, convert to common)
    const takePref = Math.min(E, prefCap);
    const convert = E * s;
    invPayout = Math.max(takePref, convert);
  }
  const founderPayout = Math.max(0, E - invPayout);
  const founderRealShare = E > 0 ? founderPayout / E : 0;
  return { prefCap, invPayout, founderPayout, founderRealShare };
}

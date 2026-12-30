export function compute({ demandPerDay, leadDays, safetyPct }) {
  const D = Math.max(20, Number(demandPerDay));
  const L = Math.max(0.1, Number(leadDays));
  const alpha = Math.max(0, Number(safetyPct) / 100);
  const binSize = 25;
  const rawUnits = D * L * (1 + alpha);
  const cards = Math.ceil(rawUnits / binSize);
  const maxWipUnits = cards * binSize;
  const daysCover = maxWipUnits / D;
  return { cards, maxWipUnits, daysCover, rawUnits };
}

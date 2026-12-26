export function cccDays(dio, dso, dpo) {
  return dio + dso - dpo;
}
export function workingCapitalM(annualRevM, dio, dso, dpo) {
  return (annualRevM * cccDays(dio, dso, dpo)) / 365;
}

export function breakevenRent(homePrice, annualRate = 0.05) {
  return (Math.max(0, homePrice) * Math.max(0.01, annualRate)) / 12;
}
export function priceToRentRatio(homePrice, monthlyRent) {
  return homePrice / Math.max(1, monthlyRent * 12);
}

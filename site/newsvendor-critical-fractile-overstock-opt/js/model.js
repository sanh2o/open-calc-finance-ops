export function criticalFractile(price, cost, salvage = 0) {
  const cu = Math.max(0, price - cost);
  const co = Math.max(0, cost - salvage);
  return cu + co > 0 ? cu / (cu + co) : 0;
}
export function normInvApprox(p) {
  // Peter Acklam's rational approximation for standard normal quantile
  const clamped = Math.min(0.999, Math.max(0.001, p));
  const a1=-39.69683028665376,a2=220.9460984245205,a3=-275.9285104469687,a4=138.357751867269,a5=-30.66479806614716,a6=2.506628277459239;
  const b1=-54.47609879822406,b2=161.5858368580409,b3=-155.6989798598866,b4=66.80131188771972,b5=-13.28068155288572;
  const c1=-0.007784894002430293,c2=-0.3223964580411365,c3=-2.400758277161838,c4=-2.549732539343734,c5=4.374664141464968,c6=2.938163982698783;
  const d1=0.007784695709041462,d2=0.3224671290700398,d3=2.445134137142996,d4=3.754408661907416;
  const plow=0.02425, phigh=1-plow;
  if (clamped < plow) {
    const q = Math.sqrt(-2 * Math.log(clamped));
    return (((((c1*q+c2)*q+c3)*q+c4)*q+c5)*q+c6) / ((((d1*q+d2)*q+d3)*q+d4)*q+1);
  }
  if (clamped > phigh) {
    const q = Math.sqrt(-2 * Math.log(1 - clamped));
    return -(((((c1*q+c2)*q+c3)*q+c4)*q+c5)*q+c6) / ((((d1*q+d2)*q+d3)*q+d4)*q+1);
  }
  const q = clamped - 0.5, r = q * q;
  return (((((a1*r+a2)*r+a3)*r+a4)*r+a5)*r+a6)*q / (((((b1*r+b2)*r+b3)*r+b4)*r+b5)*r+1);
}
export function optimalStock(mean, sd, price, cost, salvage = 0) {
  const cr = criticalFractile(price, cost, salvage);
  const z = normInvApprox(cr);
  return { cr, z, qStar: Math.max(0, mean + z * sd) };
}

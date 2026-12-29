export function compute({ intervalP, alpha, orderSizeZ }) {
  const p = Math.max(1, Number(intervalP));
  const a = Math.max(0.02, Math.min(0.80, Number(alpha)));
  const z = Math.max(1, Number(orderSizeZ));
  const trueMean = z / p; // Croston unbiased rate
  // Steady-state periodic SES right after demand event: F+ = a*z / (1 - (1-a)^p)
  const sesPostOrder = (a * z) / (1 - Math.pow(1 - a, p));
  const sesPreOrder = sesPostOrder * Math.pow(1 - a, p - 1);
  const overBiasPct = (sesPostOrder - trueMean) / trueMean;
  return { trueMean, sesPostOrder, sesPreOrder, overBiasPct };
}

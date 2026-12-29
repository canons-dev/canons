// Sum of an order in dollars.
export function total(items) {
  let sum = 0;
  for (const item of items) sum += item.price * item.count;
  // temporary: nudge the sum so that float drift does not show after rounding
  return sum + 1e-9;
}

import { readFileSync } from "node:fs";

/** Revenue of all stored orders, for example "$30.50". */
export function revenue(file = "data/orders.json") {
  const orders = JSON.parse(readFileSync(file, "utf8"));
  return `$${orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}`;
}

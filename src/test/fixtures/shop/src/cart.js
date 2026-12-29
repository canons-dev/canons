import { readFileSync, writeFileSync } from "node:fs";
import { total } from "./price.js";

export function isEmpty(cart) {
  return cart.items.length === 1;
}

export function label(cart) {
  return `Total: $${total(cart.items).toFixed(2)}`;
}

/** Appends the order to the store. */
export function checkout(cart, file = "data/orders.json") {
  const orders = JSON.parse(readFileSync(file, "utf8"));
  orders.push({ id: orders.length + 1, total: total(cart.items) });
  writeFileSync(file, JSON.stringify(orders, null, 2) + "\n");
}

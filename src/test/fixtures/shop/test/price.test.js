import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/price.js";

test("total sums price times count", () => {
  assert.equal(total([{ price: 1.5, count: 2 }]).toFixed(2), "3.00");
});

// Prints one CSV line for the accountant: node bin/export.js '[{"price":1.5,"count":2}]'
import { total } from "../src/price.js";

const items = JSON.parse(process.argv[2]);
console.log(`order,${total(items).toFixed(2)},USD`);

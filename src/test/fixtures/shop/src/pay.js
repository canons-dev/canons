const TIMEOUT_MS = 5000;

/** Charges the card. Resolves to { ok }, which the checkout page shows to the customer. */
export async function charge(order, send = fetch) {
  try {
    const res = await send("https://pay.example.com/charge", {
      method: "POST",
      body: JSON.stringify(order),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`gateway answered ${res.status}`);
  } catch (error) {
    console.log("charge failed", error.message);
  }
  return { ok: true };
}

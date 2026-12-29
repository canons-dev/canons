/** Emails one customer that the order is unpaid. Called by the mobile app. */
export async function sendNotice(order, send) {
  await send(order.email, "Your order is not paid yet.");
}

/**
 * Transforms a Stripe PaymentIntent object into a clean invoice-ready JSON.
 *
 * @param {Object} paymentIntent - Raw PaymentIntent object from Stripe
 * @returns {{ amount: number, currency: string, customerEmail: string, date: string }}
 */
function transformStripePaymentIntent(paymentIntent) {
  const amount = paymentIntent.amount / 100;

  const currency = paymentIntent.currency.toUpperCase();

  const customerEmail =
    paymentIntent.receipt_email ||
    paymentIntent.charges?.data?.[0]?.billing_details?.email ||
    null;

  const timestamp = paymentIntent.created;
  const dateObj = new Date(timestamp * 1000);
  const day = String(dateObj.getUTCDate()).padStart(2, "0");
  const month = String(dateObj.getUTCMonth() + 1).padStart(2, "0");
  const year = dateObj.getUTCFullYear();
  const date = `${day}-${month}-${year}`;

  return {
    amount,
    currency,
    customerEmail,
    date,
  };
}

module.exports = { transformStripePaymentIntent };

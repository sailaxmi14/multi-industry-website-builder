import Stripe from "stripe";

let currentKey;
let client = null;

// The Stripe client, or null when Stripe is not set up. Only test keys are
// accepted, so this project can never take real money.
export const getStripe = () => {
  const key = process.env.STRIPE_SECRET_KEY?.trim() || "";

  if (key !== currentKey) {
    const isTestKey = /^(sk|rk)_test_/.test(key);

    currentKey = key;
    client = isTestKey ? new Stripe(key, { timeout: 20000 }) : null;

    if (key && !isTestKey) {
      console.warn("STRIPE_SECRET_KEY is not a test key. Stripe is turned off.");
    }
  }

  return client;
};

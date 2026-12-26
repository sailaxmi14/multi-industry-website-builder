import api from "./api.js";

// Every function throws an Error whose message can be shown to the client.
// "refused" tells a definite answer of the server apart from a lost connection.
const send = async (request, fallback) => {
  try {
    const { data } = await request;

    return data;
  } catch (error) {
    throw Object.assign(
      new Error(error.response?.data?.message || fallback, { cause: error }),
      {
        refused: [400, 402, 404, 409].includes(error.response?.status),
        paymentStatus: error.response?.data?.payment?.paymentStatus
      }
    );
  }
};

// Stripe is offered when the server has a test key. Older servers and lost
// connections fall back to the built-in test payment.
export const hasStripe = async () => {
  try {
    const { data } = await api.get("/orders/methods");

    return data.stripe === true;
  } catch {
    return false;
  }
};

export const payWithoutStripe = async (businessProfileId, planName, mockOutcome = "success") => {
  const data = await send(
    api.post("/orders/checkout", { businessProfileId, planName, mockOutcome }),
    "The payment did not go through. Please try again."
  );

  if (!data.success) {
    throw Object.assign(new Error(data.message), {
      refused: true,
      paymentStatus: data.payment?.paymentStatus
    });
  }

  return data;
};

// Returns the address of Stripe's own payment page
export const startStripePayment = async (businessProfileId, planName) => {
  const { url } = await send(
    api.post("/orders/stripe/session", { businessProfileId, planName }),
    "Stripe could not be opened. Please try again."
  );

  return url;
};

// The server asks Stripe whether the payment is complete, then publishes
export const confirmStripePayment = (sessionId) =>
  send(
    api.post("/orders/stripe/confirm", { sessionId }),
    "The payment could not be checked. Please try again."
  );

// Stripe payments keep the ID they got from Stripe (pi_... or cs_...), so
// the way of paying needs no field of its own in the database.
const paymentSource = (transactionId) => {
  const isStripe = /^(pi|cs)_/.test(transactionId);

  return {
    provider: isStripe ? "stripe" : "simulated",
    simulated: !isStripe
  };
};

export default paymentSource;

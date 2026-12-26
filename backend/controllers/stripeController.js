import Stripe from "stripe";

import BusinessProfile from "../models/BusinessProfile.js";

import { pricingPlans } from "../config/pricing.js";
import { getStripe } from "../config/stripe.js";
import publishWebsite from "../services/publishWebsite.js";

import {
  checkoutSchema,
  confirmPaymentSchema
} from "../validators/orderValidator.js";

import getClientUrl from "../utils/clientUrl.js";
import sendValidationError from "../utils/sendValidationError.js";

const paidEvents = [
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded"
];

const findPlan = (planName) =>
  pricingPlans.find((plan) => plan.name === planName);

// Stripe counts in the smallest unit: 999 rupees are 99900 paise
const toPaise = (rupees) => rupees * 100;

const sendError = (res, status, message) =>
  res.status(status).json({
    success: false,
    message
  });

const sendNotConfigured = (res) =>
  sendError(
    res,
    503,
    "Stripe payment is not available. Please use the simulated payment"
  );

const handleError = (res, error) => {
  if (error instanceof Stripe.errors.StripeError) {
    // Stripe does not know this payment session
    if (error.code === "resource_missing") {
      return sendError(res, 404, "Payment not found");
    }

    console.error("Stripe error:", error.type);

    return sendError(
      res,
      502,
      "Stripe is not available at the moment. Please try again later"
    );
  }

  console.error("Stripe payment error:", error.name);

  return sendError(res, 500, "Unable to complete the payment");
};

// Publishes the website of a Stripe session, but only when it is fully paid
const publishPaidSession = async (session) => {
  if (session.payment_status !== "paid") {
    return {
      status: 402,
      message: "The payment is not completed yet"
    };
  }

  const { userId, businessProfileId, planName } = session.metadata ?? {};
  const plan = findPlan(planName);

  if (
    !plan ||
    session.amount_total !== toPaise(plan.price) ||
    session.currency !== "inr"
  ) {
    return {
      status: 400,
      message: "The payment does not match the price of the plan"
    };
  }

  return publishWebsite({
    userId,
    businessProfileId,
    plan,
    transactionId: session.payment_intent ?? session.id
  });
};

// Tells the checkout page whether it can offer Stripe
export const getPaymentMethods = (req, res) => {
  return res.status(200).json({
    success: true,
    stripe: getStripe() !== null
  });
};

// Opens a payment page at Stripe and returns its address
export const createStripeSession = async (req, res) => {
  try {
    const validation = checkoutSchema.safeParse(req.body);

    if (!validation.success) {
      return sendValidationError(res, validation.error);
    }

    const stripe = getStripe();

    if (!stripe) return sendNotConfigured(res);

    const { businessProfileId, planName } = validation.data;
    const { userId } = req.user;

    const website = await BusinessProfile.findOne({
      _id: businessProfileId,
      userId
    })
      .select("companyName isPaid")
      .lean();

    if (!website) {
      return sendError(res, 404, "Business profile not found");
    }

    if (website.isPaid) {
      return sendError(res, 409, "Payment already completed");
    }

    const plan = findPlan(planName);
    const returnUrl = `${getClientUrl()}/templates?id=${businessProfileId}`;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      line_items: [
        {
          price_data: {
            currency: "inr",
            unit_amount: toPaise(plan.price),
            product_data: {
              name: `${plan.name} website template`,
              description: `Website for ${website.companyName}`
            }
          },
          quantity: 1
        }
      ],

      metadata: { userId, businessProfileId, planName },
      client_reference_id: businessProfileId,

      // Stripe accounts in India need the name and address of the buyer for
      // cards from other countries, such as the 4242 test card.
      billing_address_collection: "required",

      // Stripe fills in the session ID
      success_url: `${returnUrl}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${returnUrl}&payment=cancelled`
    });

    return res.status(201).json({
      success: true,
      url: session.url
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// Called when the buyer comes back. Stripe is asked whether the payment is
// complete, because the address in the browser can be changed by anyone.
export const confirmStripePayment = async (req, res) => {
  try {
    const validation = confirmPaymentSchema.safeParse(req.body);

    if (!validation.success) {
      return sendValidationError(res, validation.error);
    }

    const stripe = getStripe();

    if (!stripe) return sendNotConfigured(res);

    const session = await stripe.checkout.sessions.retrieve(
      validation.data.sessionId
    );

    if (session.metadata?.userId !== req.user.userId) {
      return sendError(res, 404, "Payment not found");
    }

    const result = await publishPaidSession(session);

    if (!result.payment) {
      return sendError(res, result.status, result.message);
    }

    return res.status(200).json({
      success: true,
      message: "Payment successful and website published",
      payment: result.payment,
      website: result.website
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// Called by Stripe itself, so a buyer who closes the tab after paying still
// gets the website. Stripe repeats the call until the answer is 200.
export const handleStripeWebhook = async (req, res) => {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();

  if (!stripe || !secret) return sendNotConfigured(res);

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.get("Stripe-Signature"),
      secret
    );
  } catch (error) {
    console.error("Stripe webhook refused:", error.type ?? error.name);

    return sendError(res, 400, "Invalid Stripe signature");
  }

  try {
    if (paidEvents.includes(event.type)) {
      const result = await publishPaidSession(event.data.object);

      if (result.canRetry) {
        return sendError(res, 500, result.message);
      }

      // Asking again would not help, for example when the website is deleted.
      // A session that is not paid yet sends another event later.
      if (!result.payment) {
        console.error("Stripe payment not used, reason:", result.status);
      }
    }

    return res.status(200).json({ received: true });

  } catch (error) {
    console.error("Stripe webhook error:", error.name);

    return sendError(res, 500, "Unable to complete the payment");
  }
};

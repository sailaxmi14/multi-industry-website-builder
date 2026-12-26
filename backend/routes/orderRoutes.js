import express from "express";

import {
  checkout,
  getPayments,
  getWebsitePayment
} from "../controllers/orderController.js";

import {
  confirmStripePayment,
  createStripeSession,
  getPaymentMethods
} from "../controllers/stripeController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Simulated payment and website publication
router.post("/checkout", protect, checkout);

// Stripe test payment. The webhook is in app.js, because it needs the raw body.
router.get("/methods", protect, getPaymentMethods);
router.post("/stripe/session", protect, createStripeSession);
router.post("/stripe/confirm", protect, confirmStripePayment);

// Every payment of the client, newest first
router.get("/", protect, getPayments);

// Retrieve existing payment details
router.get(
  "/website/:businessProfileId",
  protect,
  getWebsitePayment
);

export default router;
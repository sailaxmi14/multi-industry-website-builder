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


router.post("/checkout", protect, checkout);


router.get("/methods", protect, getPaymentMethods);
router.post("/stripe/session", protect, createStripeSession);
router.post("/stripe/confirm", protect, confirmStripePayment);


router.get("/", protect, getPayments);


router.get(
  "/website/:businessProfileId",
  protect,
  getWebsitePayment
);

export default router;


import express from "express";

import {
  createCheckout,
  simulatePaymentSuccess,
  simulatePaymentFailure
} from "../controllers/paymentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create payment checkout
router.post("/checkout", protect, createCheckout);

// Simulate successful payment
router.post("/:paymentId/success", protect, simulatePaymentSuccess);

// Simulate failed payment
router.post("/:paymentId/failure", protect, simulatePaymentFailure);

export default router;

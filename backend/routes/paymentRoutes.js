
import express from "express";

import {
  createCheckout,
  simulatePaymentSuccess,
  simulatePaymentFailure
} from "../controllers/paymentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/checkout", protect, createCheckout);

router.post("/:paymentId/success", protect, simulatePaymentSuccess);

router.post("/:paymentId/failure", protect, simulatePaymentFailure);

export default router;

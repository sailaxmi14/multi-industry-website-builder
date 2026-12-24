import express from "express";

import {
  checkout,
  getWebsitePayment
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Simulated payment and website publication
router.post("/checkout", protect, checkout);

// Retrieve existing payment details
router.get(
  "/website/:businessProfileId",
  protect,
  getWebsitePayment
);

export default router;
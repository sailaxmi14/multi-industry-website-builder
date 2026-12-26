import express from "express";

import {
  getAllPricingPlans,
  getPricingPlanByName
} from "../controllers/pricingController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAllPricingPlans);

router.get("/:planName", protect, getPricingPlanByName);

export default router;
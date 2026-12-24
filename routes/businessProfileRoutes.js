
import express from "express";

import {
  createBusinessProfile,
  getMyBusinessProfile,
  updateBusinessProfile
} from "../controllers/businessProfileController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create business profile
router.post("/", protect, createBusinessProfile);

// Get my business profile
router.get("/me", protect, getMyBusinessProfile);

// Update my business profile
router.put("/me", protect, updateBusinessProfile);

export default router;

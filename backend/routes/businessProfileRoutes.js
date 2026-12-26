
import express from "express";

import {
  createBusinessProfile,
  deleteBusinessProfileDraft,
  getBusinessProfileDraft,
  getMyBusinessProfile,
  saveBusinessProfileDraft,
  updateBusinessProfile
} from "../controllers/businessProfileController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/draft", protect, saveBusinessProfileDraft);
router.get("/draft", protect, getBusinessProfileDraft);
router.put("/draft", protect, saveBusinessProfileDraft);
router.delete("/draft", protect, deleteBusinessProfileDraft);

// Create business profile
router.post("/", protect, createBusinessProfile);

// Get my business profile
router.get("/me", protect, getMyBusinessProfile);

// Update my business profile
router.put("/me", protect, updateBusinessProfile);

export default router;

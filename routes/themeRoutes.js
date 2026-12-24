import express from "express";

import {
  getAllThemes,
  getThemeByIndustry
} from "../controllers/themeController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAllThemes);

router.get("/:industry", protect, getThemeByIndustry);

export default router;
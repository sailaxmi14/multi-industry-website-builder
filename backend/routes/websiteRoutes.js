import express from "express";

import {
  createWebsite,
  getWebsites,
  getWebsiteById,
  updateWebsite,
  setWebsiteVisibility,
  deleteWebsite
} from "../controllers/websiteController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createWebsite);

router.get("/", getWebsites);

router.get("/:id", getWebsiteById);

router.put("/:id", updateWebsite);

router.patch("/:id/visibility", setWebsiteVisibility);

router.delete("/:id", deleteWebsite);

export default router;
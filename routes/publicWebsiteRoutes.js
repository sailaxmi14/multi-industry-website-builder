
import express from "express";

import {
  getPublicWebsite
} from "../controllers/publicWebsiteController.js";

const router = express.Router();

// Get published website using unique slug
router.get("/:slug", getPublicWebsite);

export default router;


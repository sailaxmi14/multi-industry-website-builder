
import express from "express";

import {
  getPublicWebsite
} from "../controllers/publicWebsiteController.js";

const router = express.Router();

router.get("/:slug", getPublicWebsite);

export default router;


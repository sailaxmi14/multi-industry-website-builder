import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import { uploadImages } from "../middleware/uploadMiddleware.js";

import { uploadBusinessImages } from "../controllers/uploadController.js";

const router = express.Router();

router.post(
  "/",
  protect,
  uploadImages,
  uploadBusinessImages
);

export default router;
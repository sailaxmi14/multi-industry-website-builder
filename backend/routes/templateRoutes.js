
import express from "express";
import Template from "../models/Template.js";

const router = express.Router();

// Get the four price-tiered templates
router.get("/", async (req, res) => {
  try {
    const templates = await Template.find({
      tierName: { $exists: true }
    }).sort({ price: 1 });

    res.status(200).json({
      success: true,
      count: templates.length,
      templates
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch templates",
      error: error.message
    });
  }
});

export default router;

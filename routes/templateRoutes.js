
import express from "express";
import Template from "../models/Template.js";

const router = express.Router();

// Get all active templates
router.get("/", async (req, res) => {
  try {
    const { industry } = req.query;

    const filter = { isActive: true };

    if (industry) {
      filter.industry = industry;
    }

    const templates = await Template.find(filter);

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

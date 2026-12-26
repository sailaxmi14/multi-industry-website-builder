import IndustryTheme from "../models/IndustryTheme.js";
import { normalizeIndustryTheme } from "../config/industryThemeDefaults.js";

const industryMap = {
  hospital: "Healthcare",
  it: "IT & Software",
  "real-estate": "Real Estate",
  restaurant: "Restaurant"
};

const themeFields = [
  "industryName",
  "primaryColor",
  "secondaryColor",
  "accentColor",
  "bannerImageUrl",
  "fontFamily",
  "icons",
  "layout"
].join(" ");

// Get all industry themes
export const getAllThemes = async (req, res) => {
  try {
    const themes = await IndustryTheme.find()
      .select(themeFields)
      .sort({ industryName: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: themes.length,
      themes: themes.map(normalizeIndustryTheme),
    });

  } catch (error) {
    console.error("Fetch themes error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch industry themes"
    });
  }
};

// Get theme by industry
export const getThemeByIndustry = async (req, res) => {
  try {
    const industry = req.params.industry
      .trim()
      .toLowerCase();

    if (!Object.hasOwn(industryMap, industry)) {
      return res.status(400).json({
        success: false,
        message: "Invalid industry"
      });
    }

    const industryName = industryMap[industry];

    const theme = await IndustryTheme.findOne({
      industryName
    })
      .select(themeFields)
      .lean();

    if (!theme) {
      return res.status(404).json({
        success: false,
        message: "Industry theme not found"
      });
    }

    return res.status(200).json({
      success: true,
      theme: normalizeIndustryTheme(theme)
    });

  } catch (error) {
    console.error(
      "Fetch industry theme error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch industry theme"
    });
  }
};
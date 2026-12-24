
import BusinessProfile from "../models/BusinessProfile.js";

// Create a business profile
export const createBusinessProfile = async (req, res) => {
  try {
    const existingProfile = await BusinessProfile.findOne({
      userId: req.user.userId
    });

    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message: "Business profile already exists for this user"
      });
    }

    const {
      companyName,
      industry,
      logo,
      tagline,
      about,
      founder,
      services,
      portfolio,
      gallery,
      statistics,
      reviews,
      mapLocation,
      contact,
      socialLinks
    } = req.body;

    const profile = await BusinessProfile.create({
      userId: req.user.userId,
      companyName,
      industry,
      logo,
      tagline,
      about,
      founder,
      services,
      portfolio,
      gallery,
      statistics,
      reviews,
      mapLocation,
      contact,
      socialLinks
    });

    res.status(201).json({
      success: true,
      message: "Business profile created successfully",
      profile
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create business profile",
      error: error.message
    });
  }
};

// Get logged-in user's business profile
export const getMyBusinessProfile = async (req, res) => {
  try {
    const profile = await BusinessProfile.findOne({
      userId: req.user.userId
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Business profile not found"
      });
    }

    res.status(200).json({
      success: true,
      profile
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch business profile",
      error: error.message
    });
  }
};

// Update logged-in user's business profile
export const updateBusinessProfile = async (req, res) => {
  try {
    const allowedFields = [
      "companyName",
      "industry",
      "logo",
      "tagline",
      "about",
      "founder",
      "services",
      "portfolio",
      "gallery",
      "statistics",
      "reviews",
      "mapLocation",
      "contact",
      "socialLinks"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const profile = await BusinessProfile.findOneAndUpdate(
      { userId: req.user.userId },
      { $set: updates },
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Business profile not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Business profile updated successfully",
      profile
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update business profile",
      error: error.message
    });
  }
};

import mongoose from "mongoose";

import BusinessProfile from "../models/BusinessProfile.js";

import {
  createWebsiteSchema,
  updateWebsiteSchema
} from "../validators/websiteValidator.js";

import {
  mapWebsiteToDB,
  mapWebsiteToResponse,
  mapWebsiteUpdateToDB
} from "../utils/websiteMapper.js";

const validationError = (res, error) => {
  return res.status(400).json({
    success: false,
    message: "Validation failed",
    errors: error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message
    }))
  });
};

const handleServerError = (res, error) => {
  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Invalid business profile data"
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "A duplicate business record already exists"
    });
  }

  if (error.name === "VersionError") {
    return res.status(409).json({
      success: false,
      message: "Website was modified. Please refresh and try again"
    });
  }

  console.error("Website controller error:", error.name);

  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

export const createWebsite = async (req, res) => {
  try {
    const validation = createWebsiteSchema.safeParse(req.body);

    if (!validation.success) {
      return validationError(res, validation.error);
    }

    const websiteData = mapWebsiteToDB(validation.data);

    const website = await BusinessProfile.create({
      ...websiteData,
      userId: req.user.userId,
      isPaid: false,
      isPublished: false
    });

    return res.status(201).json({
      success: true,
      message: "Business profile created successfully",
      website: mapWebsiteToResponse(website)
    });

  } catch (error) {
    return handleServerError(res, error);
  }
};

export const getWebsites = async (req, res) => {
  try {
    const websites = await BusinessProfile.find({
      userId: req.user.userId
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: websites.length,
      websites: websites.map(mapWebsiteToResponse)
    });

  } catch (error) {
    return handleServerError(res, error);
  }
};

export const getWebsiteById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid website ID"
      });
    }

    const website = await BusinessProfile.findOne({
      _id: id,
      userId: req.user.userId
    });

    if (!website) {
      return res.status(404).json({
        success: false,
        message: "Website not found"
      });
    }

    return res.status(200).json({
      success: true,
      website: mapWebsiteToResponse(website)
    });

  } catch (error) {
    return handleServerError(res, error);
  }
};

export const updateWebsite = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid website ID"
      });
    }

    const validation = updateWebsiteSchema.safeParse(req.body);

    if (!validation.success) {
      return validationError(res, validation.error);
    }

    const website = await BusinessProfile.findOne({
      _id: id,
      userId: req.user.userId
    });

    if (!website) {
      return res.status(404).json({
        success: false,
        message: "Website not found"
      });
    }

    mapWebsiteUpdateToDB(website, validation.data);

    const updatedWebsite = await website.save();

    return res.status(200).json({
      success: true,
      message: "Business profile updated successfully",
      website: mapWebsiteToResponse(updatedWebsite)
    });

  } catch (error) {
    return handleServerError(res, error);
  }
};

export const deleteWebsite = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid website ID"
      });
    }

    const website = await BusinessProfile.findOneAndDelete({
      _id: id,
      userId: req.user.userId
    });

    if (!website) {
      return res.status(404).json({
        success: false,
        message: "Website not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Business profile deleted successfully"
    });

  } catch (error) {
    return handleServerError(res, error);
  }
};
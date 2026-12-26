
import BusinessProfile from "../models/BusinessProfile.js";

const mergeDraftData = (saved, incoming) => {
  if (
    !saved ||
    !incoming ||
    typeof saved !== "object" ||
    typeof incoming !== "object" ||
    Array.isArray(saved) ||
    Array.isArray(incoming)
  ) {
    return incoming;
  }

  const merged = { ...saved };

  for (const [key, value] of Object.entries(incoming)) {
    if (value === undefined || ["__proto__", "constructor", "prototype"].includes(key)) {
      continue;
    }

    merged[key] =
      value && typeof value === "object" && !Array.isArray(value)
        ? mergeDraftData(saved[key], value)
        : value;
  }

  return merged;
};

const getDraftData = (body) => {
  const { draftData } = body || {};

  if (
    !draftData ||
    typeof draftData !== "object" ||
    Array.isArray(draftData)
  ) {
    return null;
  }

  return draftData;
};

export const saveBusinessProfileDraft = async (req, res) => {
  try {
    const incoming = getDraftData(req.body);

    if (!incoming) {
      return res.status(400).json({
        success: false,
        message: "Draft data must be an object"
      });
    }

    let draft = await BusinessProfile.findOne({
      userId: req.user.userId,
      isDraft: true
    });

    const draftData = mergeDraftData(draft?.draftData, incoming);

    if (draft) {
      draft.draftData = draftData;
      await draft.save();
    } else {
      try {
        draft = await BusinessProfile.create({
          userId: req.user.userId,
          isDraft: true,
          draftData
        });
      } catch (error) {
        if (error.code !== 11000) throw error;

        draft = await BusinessProfile.findOne({
          userId: req.user.userId,
          isDraft: true
        });

        if (!draft) throw error;

        draft.draftData = mergeDraftData(draft.draftData, incoming);
        await draft.save();
      }
    }

    return res.status(200).json({
      success: true,
      message: "Draft saved successfully",
      draft: {
        data: draft.draftData,
        updatedAt: draft.updatedAt
      }
    });
  } catch (error) {
    console.error("Business profile draft save error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Unable to save business profile draft"
    });
  }
};

export const getBusinessProfileDraft = async (req, res) => {
  try {
    const draft = await BusinessProfile.findOne({
      userId: req.user.userId,
      isDraft: true
    });

    if (!draft) {
      return res.status(404).json({
        success: false,
        message: "Business profile draft not found"
      });
    }

    return res.status(200).json({
      success: true,
      draft: {
        data: draft.draftData,
        updatedAt: draft.updatedAt
      }
    });
  } catch (error) {
    console.error("Business profile draft fetch error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch business profile draft"
    });
  }
};

export const deleteBusinessProfileDraft = async (req, res) => {
  try {
    await BusinessProfile.deleteOne({
      userId: req.user.userId,
      isDraft: true
    });

    return res.status(200).json({
      success: true,
      message: "Business profile draft cleared"
    });
  } catch (error) {
    console.error("Business profile draft delete error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Unable to clear business profile draft"
    });
  }
};

// Create a business profile
export const createBusinessProfile = async (req, res) => {
  try {
    const existingProfile = await BusinessProfile.findOne({
      userId: req.user.userId,
      isDraft: { $ne: true }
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

    const profileData = {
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
    };

    const draft = await BusinessProfile.findOne({
      userId: req.user.userId,
      isDraft: true
    });

    let profile;

    if (draft) {
      draft.set({
        ...profileData,
        isDraft: false,
        draftData: undefined,
        isPaid: false,
        isPublished: false
      });
      profile = await draft.save();
    } else {
      profile = await BusinessProfile.create({
        ...profileData,
        userId: req.user.userId
      });
    }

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
      userId: req.user.userId,
      isDraft: { $ne: true }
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
      { userId: req.user.userId, isDraft: { $ne: true } },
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

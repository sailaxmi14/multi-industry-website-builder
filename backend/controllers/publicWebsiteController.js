
import BusinessProfile from "../models/BusinessProfile.js";

export const getPublicWebsite = async (req, res) => {
  try {
    const { slug } = req.params;

    const profile = await BusinessProfile.findOne({
      slug,
      isPaid: true,
      isPublished: true
    }).select(
      "companyName industry logo tagline about founder services portfolio gallery statistics reviews mapLocation contact socialLinks selectedPlan slug"
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Website not found or not published"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Published website fetched successfully",
      website: profile
    });

  } catch (error) {
    console.error("Public website error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch website"
    });
  }
};

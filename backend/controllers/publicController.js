import BusinessProfile from "../models/BusinessProfile.js";
import IndustryTheme from "../models/IndustryTheme.js";

import { mapWebsiteToResponse } from "../utils/websiteMapper.js";
import { getPlanFeatures } from "../utils/planFeatures.js";
import { normalizeIndustryTheme } from "../config/industryThemeDefaults.js";

const themeFields = [
  "industryName",
  "primaryColor",
  "secondaryColor",
  "accentColor",
  "bannerImageUrl",
  "fontFamily",
  "icons",
  "layout",
  "-_id"
].join(" ");

const isSlug = (slug) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);

export const getPublicWebsite = async (req, res) => {
  try {
    const slug = req.params.slug.trim().toLowerCase();

    // Validate website slug
    if (!isSlug(slug)) {
      return res.status(400).json({
        success: false,
        message: "Invalid website slug"
      });
    }

    // Retrieve only paid and published websites
    const website = await BusinessProfile.findOne({
      slug,
      isPaid: true,
      isPublished: true
    });

    if (!website) {
      return res.status(404).json({
        success: false,
        message: "Website not found"
      });
    }

    // Retrieve industry-specific theme
    const theme = await IndustryTheme.findOne({
      industryName: website.industry
    })
      .select(themeFields)
      .lean();

    if (!theme) {
      return res.status(404).json({
        success: false,
        message: "Industry theme not found"
      });
    }

    // Retrieve features allowed by the purchased plan
    const features = getPlanFeatures(website.selectedPlan);

    const mappedWebsite = mapWebsiteToResponse(website);

    // Common features available in all four plans
    const publicWebsite = {
      companyName: mappedWebsite.companyName,
      tagline: mappedWebsite.tagline,
      industry: mappedWebsite.industry,
      aboutCompany: mappedWebsite.aboutCompany,
      logoUrl: mappedWebsite.logoUrl,
      services: mappedWebsite.services,
      phone: mappedWebsite.phone,
      email: mappedWebsite.email,
      address: mappedWebsite.address,
      socialLinks: mappedWebsite.socialLinks,
      whatsapp: mappedWebsite.whatsapp,
      openingHours: mappedWebsite.openingHours,
      faqs: mappedWebsite.faqs,
      design: mappedWebsite.design,
      slug: website.slug,
      selectedPlan: website.selectedPlan
    };

    // Standard, Professional and Premium
    if (features.founderDetails) {
      publicWebsite.founderName =
        mappedWebsite.founderName;

      publicWebsite.founderDesignation =
        mappedWebsite.founderDesignation;

      publicWebsite.founderPhotoUrl =
        mappedWebsite.founderPhotoUrl;

      publicWebsite.aboutFounder =
        mappedWebsite.aboutFounder;
    }

    // Business statistics
    if (features.statistics) {
      publicWebsite.totalProjects =
        mappedWebsite.totalProjects;

      publicWebsite.totalClients =
        mappedWebsite.totalClients;
    }

    // Google Maps
    if (features.googleMaps) {
      publicWebsite.googleMapLink =
        mappedWebsite.googleMapLink;
    }

    // Professional and Premium
    if (features.portfolio) {
      publicWebsite.portfolio =
        mappedWebsite.portfolio;
    }

    // Image gallery
    if (features.gallery) {
      publicWebsite.galleryImages =
        mappedWebsite.galleryImages;
    }

    // Customer reviews
    if (features.reviews) {
      publicWebsite.reviews =
        mappedWebsite.reviews;
    }

    return res.status(200).json({
      success: true,
      website: publicWebsite,
      theme: normalizeIndustryTheme(theme),
      features
    });

  } catch (error) {
    console.error("Public website error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve website"
    });
  }
};


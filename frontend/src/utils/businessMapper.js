import { normalizeMapInput } from "./googleMaps.js";

const industryMap = {
  Healthcare: "hospital",
  "IT & Software": "it",
  "Real Estate": "real-estate",
  Restaurant: "restaurant"
};

const reverseIndustryMap = {
  hospital: "Healthcare",
  it: "IT & Software",
  "real-estate": "Real Estate",
  restaurant: "Restaurant"
};

// Convert frontend industry into backend industry
export const getIndustryKey = (industry) => {
  if (Object.hasOwn(industryMap, industry)) {
    return industryMap[industry];
  }

  if (Object.hasOwn(reverseIndustryMap, industry)) {
    return industry;
  }

  throw new Error("Please select a valid industry.");
};

// Convert backend industry into frontend industry
export const getIndustryName = (industry) => {
  if (Object.hasOwn(reverseIndustryMap, industry)) {
    return reverseIndustryMap[industry];
  }

  if (Object.hasOwn(industryMap, industry)) {
    return industry;
  }

  throw new Error("Unsupported business industry.");
};

// Convert statistics into valid numbers
const convertStatistic = (value, fieldName) => {
  if (
    value === undefined ||
    value === null ||
    String(value).trim() === ""
  ) {
    throw new Error(`${fieldName} is required.`);
  }

  const number = Number(value);

  if (!Number.isSafeInteger(number) || number < 0) {
    throw new Error(
      `${fieldName} must be a non-negative whole number.`
    );
  }

  return number;
};

// Retrieve an uploaded or existing image URL
const getImageUrl = (image) => {
  if (typeof image === "string") {
    return image;
  }

  return image?.url || "";
};

// A row the client added but left completely empty
export const isBlankEntry = (entry) =>
  ![
    entry.name, entry.title, entry.description,
    entry.customerName, entry.reviewText, entry.comment
  ].some((value) => value?.trim());

export const cleanPhone = (value) =>
  (value || "").replace(/[\s()-]/g, "");

// Convert services and portfolio entries
const mapEntriesToAPI = (entries = []) => {
  return entries.filter((entry) => !isBlankEntry(entry)).map((entry) => ({
    title: (entry.name || entry.title || "").trim(),
    description: (entry.description || "").trim(),

    ...(entry.imageUrl
      ? { imageUrl: entry.imageUrl }
      : {})
  }));
};

// Convert frontend form data into backend request data
export const mapBusinessToAPI = (
  businessData,
  uploadedImages = {}
) => {
  const {
    companyInfo,
    brandingFounder,
    servicesPortfolio,
    businessStats,
    reviewsTestimonials,
    contactDetails,
    extras
  } = businessData;

  const logoUrl =
    uploadedImages.logoUrl ||
    getImageUrl(brandingFounder.logo);

  const founderPhotoUrl =
    uploadedImages.founderPhotoUrl ||
    getImageUrl(brandingFounder.founderPhoto);

  if (!logoUrl) {
    throw new Error("Company logo is required.");
  }



  // Preserve existing gallery images during editing
  const existingGalleryImages = (
    servicesPortfolio.gallery || []
  )
    .filter((image) => !image?.file)
    .map(getImageUrl)
    .filter(Boolean);

  const newGalleryImages =
    uploadedImages.galleryImages || [];

  const galleryImages = [
    ...existingGalleryImages,
    ...newGalleryImages
  ];

  if (galleryImages.length > 20) {
    throw new Error(
      "Maximum 20 gallery images are allowed."
    );
  }

  const founderName =
    brandingFounder.founderName?.trim();

  const founderDesignation =
    brandingFounder.founderDesignation?.trim();

  return {
    companyName: companyInfo.companyName.trim(),

    tagline: companyInfo.tagline.trim(),

    industry: getIndustryKey(companyInfo.industry),

    aboutCompany: companyInfo.aboutCompany.trim(),

    logoUrl,

    // Sent even when empty, so that clearing the name is saved
    founderName: founderName || "",

    ...(founderDesignation
      ? { founderDesignation }
      : {}),

    ...(founderPhotoUrl ? { founderPhotoUrl } : {}),

    aboutFounder: brandingFounder.founderBio.trim(),

    services: mapEntriesToAPI(
      servicesPortfolio.services
    ),

    portfolio: mapEntriesToAPI(
      servicesPortfolio.portfolio
    ),

    galleryImages,

    totalProjects: convertStatistic(
      businessStats.totalProjects,
      "Total projects"
    ),

    totalClients: convertStatistic(
      businessStats.totalClients,
      "Total clients"
    ),

    reviews: (
      reviewsTestimonials.reviews || []
    ).filter((review) => !isBlankEntry(review)).map((review) => ({
      name: (
        review.customerName ||
        review.name ||
        ""
      ).trim(),

      comment: (
        review.reviewText ||
        review.comment ||
        ""
      ).trim(),

      ...(review.rating !== undefined &&
      review.rating !== null &&
      review.rating !== ""
        ? { rating: Number(review.rating) }
        : {})
    })),

    googleMapLink: normalizeMapInput(contactDetails.googleMapLink),

    phone: cleanPhone(contactDetails.phone),

    email: contactDetails.email.trim().toLowerCase(),

    address: contactDetails.address.trim(),

    socialLinks: {
      website: contactDetails.website?.trim() || "",

      instagram:
        contactDetails.socialLinks?.instagram?.trim() || "",

      facebook:
        contactDetails.socialLinks?.facebook?.trim() || "",

      linkedin:
        contactDetails.socialLinks?.linkedin?.trim() || ""
    },

    whatsapp: cleanPhone(extras?.whatsapp),

    openingHours: extras?.openingHours || [],

    faqs: (extras?.faqs || [])
      .map((faq) => ({
        question: faq.question.trim(),
        answer: faq.answer.trim()
      }))
      .filter((faq) => faq.question || faq.answer)
  };
};

// Convert backend services and portfolio into frontend data
const mapEntriesToFrontend = (entries = []) => {
  return entries.map((entry, index) => ({
    id: `entry-${index}`,
    name: entry.title || "",
    description: entry.description || "",
    imageUrl: entry.imageUrl || ""
  }));
};

// Convert backend response into frontend form and template data
export const mapAPIToBusiness = (website) => {
  if (!website) {
    throw new Error("Business profile is missing.");
  }

  return {
    companyInfo: {
      companyName: website.companyName || "",
      tagline: website.tagline || "",
      industry: getIndustryName(website.industry),
      aboutCompany: website.aboutCompany || ""
    },

    brandingFounder: {
      logo: website.logoUrl || null,
      founderName: website.founderName || "",

      founderDesignation:
        website.founderDesignation || "",

      founderPhoto: website.founderPhotoUrl || null,
      founderBio: website.aboutFounder || ""
    },

    servicesPortfolio: {
      services: mapEntriesToFrontend(
        website.services
      ),

      portfolio: mapEntriesToFrontend(
        website.portfolio
      ),

      gallery: (website.galleryImages || []).map(
        (url, index) => ({
          id: `gallery-${index}`,
          url,
          preview: url
        })
      )
    },

    businessStats: {
      totalProjects: website.totalProjects ?? "",
      totalClients: website.totalClients ?? ""
    },

    reviewsTestimonials: {
      reviews: (website.reviews || []).map(
        (review, index) => ({
          id: `review-${index}`,
          customerName: review.name || "",
          reviewText: review.comment || "",
          comment: review.comment || "",
          rating: review.rating
        })
      )
    },

    contactDetails: {
      phone: website.phone || "",
      email: website.email || "",
      address: website.address || "",

      website: website.socialLinks?.website || "",

      googleMapLink: website.googleMapLink || "",

      socialLinks: {
        instagram: website.socialLinks?.instagram || "",
        facebook: website.socialLinks?.facebook || "",
        linkedin: website.socialLinks?.linkedin || ""
      }
    },

    extras: {
      whatsapp: website.whatsapp || "",
      openingHours: website.openingHours || [],
      faqs: (website.faqs || []).map((faq, index) => ({
        id: `faq-${index}`,
        ...faq
      }))
    },

    // The client's own colours, fonts, corners and opening photo. The business
    // form does not send them: they are saved by the theme studio.
    design: website.design || {}
  };
};


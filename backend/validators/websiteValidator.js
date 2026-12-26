import { z } from "zod";

const industries = [
  "hospital",
  "it",
  "real-estate",
  "restaurant"
];

const imageUrlSchema = z.string()
  .trim()
  .url("Please provide a valid image URL")
  .refine((url) => url.startsWith("https://"), {
    message: "Image URL must use HTTPS"
  });

const serviceSchema = z.strictObject({
  title: z.string()
    .trim()
    .min(1, "Service title is required")
    .max(100, "Service title cannot exceed 100 characters"),

  description: z.string()
    .trim()
    .min(1, "Service description is required")
    .max(500, "Service description cannot exceed 500 characters"),

  imageUrl: imageUrlSchema.optional()
});

const portfolioSchema = z.strictObject({
  title: z.string()
    .trim()
    .min(1, "Project title is required")
    .max(100, "Project title cannot exceed 100 characters"),

  description: z.string()
    .trim()
    .min(1, "Project description is required")
    .max(1000, "Project description cannot exceed 1000 characters"),

  imageUrl: imageUrlSchema.optional()
});

const reviewSchema = z.strictObject({
  name: z.string()
    .trim()
    .min(1, "Reviewer name is required")
    .max(100, "Reviewer name cannot exceed 100 characters"),

  comment: z.string()
    .trim()
    .min(1, "Review comment is required")
    .max(1000, "Review cannot exceed 1000 characters"),

  rating: z.number()
    .int("Rating must be a whole number")
    .min(1, "Rating must be at least 1")
    .max(5, "Rating cannot exceed 5")
    .optional()
});

const googleMapSchema = z.string()
  .trim()
  .url("Please provide a valid Google Maps URL")
  .refine((value) => {
    try {
      const url = new URL(value);

      if (url.protocol !== "https:") {
        return false;
      }

      if (url.username || url.password || url.port) {
        return false;
      }

      if (
        url.hostname === "www.google.com" ||
        url.hostname === "google.com"
      ) {
        return url.pathname === "/maps" ||
          url.pathname.startsWith("/maps/");
      }

      if (url.hostname === "maps.google.com") {
        return true;
      }

      if (url.hostname === "maps.app.goo.gl") {
        return url.pathname.length > 1;
      }

      return false;
    } catch {
      return false;
    }
  }, {
    message: "Only valid Google Maps links are allowed"
  });

const socialUrlSchema = z.preprocess(
  (value) => {
    if (typeof value === "string" && value.trim() === "") {
      return undefined;
    }

    return value;
  },
  z.string()
    .trim()
    .url("Please provide a valid social media URL")
    .refine((url) => url.startsWith("https://"), {
      message: "Social media URL must use HTTPS"
    })
    .optional()
);

const socialLinksSchema = z.strictObject({
  website: socialUrlSchema,
  facebook: socialUrlSchema,
  instagram: socialUrlSchema,
  linkedin: socialUrlSchema
});

const timeSchema = z.string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use a time such as 09:30");

// One entry per open day; a day that is missing is closed. The same opening
// and closing time means open 24 hours. Closing after midnight is allowed.
const openingHoursSchema = z.array(
  z.strictObject({
    day: z.enum(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]),
    open: timeSchema,
    close: timeSchema
  })
)
  .max(7, "Add each day once")
  .refine(
    (hours) => new Set(hours.map((entry) => entry.day)).size === hours.length,
    "Add each day once"
  );

const faqSchema = z.strictObject({
  question: z.string()
    .trim()
    .min(1, "Question is required")
    .max(200, "Question cannot exceed 200 characters"),

  answer: z.string()
    .trim()
    .min(1, "Answer is required")
    .max(1000, "Answer cannot exceed 1000 characters")
});

const colorSchema = z.string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a color such as #1976D2");

// The user's own look. A field that is left out keeps the industry's look.
const designSchema = z.strictObject({
  primaryColor: colorSchema.optional(),
  accentColor: colorSchema.optional(),

  font: z.enum(["modern", "friendly", "elegant", "classic", "strong"], {
    error: "Please select a valid font"
  }).optional(),

  corners: z.enum(["sharp", "soft", "round"], {
    error: "Please select a valid corner style"
  }).optional(),

  bannerImageUrl: imageUrlSchema.optional()
});

const websiteSchema = z.strictObject({
  companyName: z.string()
    .trim()
    .min(1, "Company name is required")
    .max(100, "Company name cannot exceed 100 characters"),

  tagline: z.string()
    .trim()
    .min(1, "Tagline is required")
    .max(200, "Tagline cannot exceed 200 characters"),

  industry: z.enum(industries, {
    error: "Please select a valid industry"
  }),

  // Optional: the template skips the section when it is empty.
  aboutCompany: z.string()
    .trim()
    .max(3000, "Company description cannot exceed 3000 characters")
    .optional(),

  logoUrl: imageUrlSchema,

  // Optional: an empty value clears a name saved earlier.
  founderName: z.string()
    .trim()
    .max(100, "Founder name cannot exceed 100 characters")
    .optional(),

  founderDesignation: z.string()
    .trim()
    .min(1, "Founder designation cannot be empty")
    .max(100, "Founder designation cannot exceed 100 characters")
    .optional(),

  founderPhotoUrl: imageUrlSchema.optional(),

  aboutFounder: z.string()
    .trim()
    .max(2000, "Founder description cannot exceed 2000 characters")
    .optional(),

  galleryImages: z.array(imageUrlSchema)
    .max(20, "Maximum 20 gallery images are allowed"),

  services: z.array(serviceSchema)
    .min(1, "At least one service is required")
    .max(30, "Maximum 30 services are allowed"),

  portfolio: z.array(portfolioSchema)
    .max(30, "Maximum 30 projects are allowed"),

  totalProjects: z.number()
    .int("Total projects must be a whole number")
    .nonnegative("Total projects cannot be negative"),

  totalClients: z.number()
    .int("Total clients must be a whole number")
    .nonnegative("Total clients cannot be negative"),

  reviews: z.array(reviewSchema)
    .max(50, "Maximum 50 reviews are allowed"),

  googleMapLink: googleMapSchema,

  phone: z.string()
    .trim()
    .regex(/^\+?[0-9]{10,15}$/, "Please enter a valid phone number"),

  email: z.string()
    .trim()
    .email("Please enter a valid email address")
    .toLowerCase(),

  address: z.string()
    .trim()
    .max(500, "Business address cannot exceed 500 characters")
    .optional(),

  socialLinks: socialLinksSchema.optional(),

  // An empty value removes a number saved earlier.
  whatsapp: z.string()
    .trim()
    .regex(/^(\+?[0-9]{10,15})?$/, "Please enter a valid WhatsApp number")
    .optional(),

  openingHours: openingHoursSchema.optional(),

  faqs: z.array(faqSchema)
    .max(15, "Maximum 15 questions are allowed")
    .optional(),

  // null removes a design saved earlier.
  design: designSchema.nullish()
});

export const createWebsiteSchema = websiteSchema.extend({
  galleryImages: websiteSchema.shape.galleryImages.default([]),
  portfolio: websiteSchema.shape.portfolio.default([]),
  reviews: websiteSchema.shape.reviews.default([])
});

export const updateWebsiteSchema = websiteSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update"
  });

export const visibilitySchema = z.strictObject({
  isPublished: z.boolean()
});


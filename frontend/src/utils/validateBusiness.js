import { cleanPhone, isBlankEntry } from "./businessMapper.js";
import {
  isGoogleMapLink, mapNeedsAddress, normalizeMapInput
} from "./googleMaps.js";

const isCount = (value) =>
  /^\d+$/.test(String(value)) && Number.isSafeInteger(Number(value));

const isPhone = (value) => /^\+?\d{10,15}$/.test(cleanPhone(value));

const isHttpsUrl = (value) => {
  try {
    const url = new URL(value.trim());

    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
};

const checks = [
  // Company Info
  ({ companyInfo: company }) => {
    if (!company.companyName.trim()) return "Enter your company name.";
    if (!company.industry) return "Select your industry.";
    if (!company.tagline.trim()) return "Enter a tagline.";
  },

  // Branding & Founder
  ({ brandingFounder: branding }) => {
    if (!branding.logo) return "Upload your company logo.";
  },

  // Gallery, Services & Portfolio
  ({ servicesPortfolio: work }) => {
    const services = work.services.filter((item) => !isBlankEntry(item));
    const projects = work.portfolio.filter((item) => !isBlankEntry(item));

    if (!services.length) return "Add at least one service.";

    if ([...services, ...projects].some((item) =>
      !item.name.trim() || !item.description.trim()
    )) {
      return "Every service and project needs a title and a short description.";
    }
  },

  // Business Stats
  ({ businessStats: stats }) => {
    if (!isCount(stats.totalProjects) || !isCount(stats.totalClients)) {
      return "Enter both numbers. Use 0 if you are just starting.";
    }
  },

  // Reviews & Google Map Link
  ({ reviewsTestimonials, contactDetails: contact }) => {
    if (reviewsTestimonials.reviews.some((review) =>
      !isBlankEntry(review) &&
      (!review.customerName.trim() || !review.reviewText.trim())
    )) {
      return "Every review needs a client name and the review text.";
    }

    if (!isGoogleMapLink(normalizeMapInput(contact.googleMapLink))) {
      return "Add a Google Maps link or type your address for the map.";
    }
  },

  // Contact Details
  ({ contactDetails: contact }) => {
    if (!isPhone(contact.phone)) {
      return "Enter a valid phone number with 10 to 15 digits.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) {
      return "Enter a valid email address.";
    }

    if (!contact.address.trim() && mapNeedsAddress(contact.googleMapLink)) {
      return "Enter the full business address. Your short Google Maps link needs it to show the map.";
    }

    if ([contact.website, ...Object.values(contact.socialLinks)].some(
      (value) => value?.trim() && !isHttpsUrl(value)
    )) {
      return "Website and social media links must start with https://";
    }
  },

  // Optional extras
  ({ extras }) => {
    if (extras.whatsapp.trim() && !isPhone(extras.whatsapp)) {
      return "Enter a WhatsApp number with 10 to 15 digits, or leave it empty.";
    }

    if (extras.openingHours.some(({ open, close }) => !open || !close)) {
      return "Choose an opening and a closing time for every open day.";
    }

    if (extras.faqs.some(({ question, answer }) =>
      Boolean(question.trim()) !== Boolean(answer.trim())
    )) {
      return "Every question needs an answer.";
    }
  }
];

// Returns the first problem in a form section, or "" when it is complete
export const validateSection = (step, data) => checks[step](data) || "";


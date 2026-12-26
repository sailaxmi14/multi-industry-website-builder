import { getGoogleMapEmbedUrl } from "./googleMaps";
import { groupHours, openStatus } from "./openingHours";

const imageUrl = (image) =>
  typeof image === "string" ? image : image?.url || image?.preview || "";

const entries = (items = []) =>
  items
    .map((item) => ({
      title: (item.name || item.title || "").trim(),
      description: (item.description || "").trim(),
      image: item.imageUrl || ""
    }))
    .filter((item) => item.title);

const isCount = (value) =>
  value !== "" && value !== null && value !== undefined &&
  Number.isFinite(Number(value));

const digitsOf = (phone) => phone.replace(/[\s()-]/g, "");

// "+919876543210" → "+91 98765 43210". Other numbers stay as they were typed.
const formatPhone = (phone) =>
  phone.replace(/^(\+91)?(\d{5})(\d{5})$/, (match, code, first, second) =>
    [code, first, second].filter(Boolean).join(" ")
  );

const phoneUrl = (phone) => {
  const number = digitsOf(phone);

  return /^\+?\d{10,15}$/.test(number) ? `tel:${number}` : "";
};

// WhatsApp needs the country code. A plain ten-digit number is Indian.
const whatsappUrl = (phone, companyName) => {
  const number = digitsOf(phone).replace("+", "");

  if (!/^\d{10,15}$/.test(number)) return "";

  const text = encodeURIComponent(`Hello ${companyName}, I found your website and`);

  return `https://wa.me/${number.length === 10 ? "91" : ""}${number}?text=${text}%20`;
};

// Only allow external links that use HTTPS
const httpsUrl = (value) => {
  if (typeof value !== "string" || !value.trim()) return "";

  try {
    const url = new URL(value.trim());

    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : "";
  } catch {
    return "";
  }
};

const readContact = (contact, extras, companyName) => {
  const phone = contact.phone?.trim() || "";
  const email = contact.email?.trim() || "";
  const links = { website: contact.website, ...contact.socialLinks };

  return {
    phone: formatPhone(phone),
    phoneUrl: phoneUrl(phone),
    email,
    emailUrl: email && `mailto:${encodeURIComponent(email).replace("%40", "@")}`,
    address: contact.address?.trim() || "",
    whatsappUrl: whatsappUrl(extras.whatsapp || "", companyName),

    socials: ["website", "instagram", "facebook", "linkedin"]
      .map((network) => ({ network, url: httpsUrl(links[network]) }))
      .filter((social) => social.url)
  };
};

// Average of the ratings the client entered, or null when there are too few
const readRating = (reviews) => {
  const ratings = reviews.map((review) => review.rating).filter(Boolean);

  if (ratings.length < 2) return null;

  const total = ratings.reduce((sum, rating) => sum + rating, 0);

  return {
    average: (total / ratings.length).toFixed(1),
    count: ratings.length
  };
};

// Flatten the saved profile into what the templates display. Anything the
// client left empty becomes "" or [], and the matching section is skipped.
export const readSite = (business) => {
  const company = business?.companyInfo || {};
  const branding = business?.brandingFounder || {};
  const work = business?.servicesPortfolio || {};
  const stats = business?.businessStats || {};
  const contact = business?.contactDetails || {};
  const extras = business?.extras || {};
  const companyName = company.companyName || "Your Business";

  const reviews = (business?.reviewsTestimonials?.reviews || [])
    .map((review) => {
      const rating = Number(review.rating);

      return {
        name: review.customerName || review.name || "Client",
        comment: review.reviewText || review.comment || "",
        rating: rating >= 1 && rating <= 5 ? Math.round(rating) : 0
      };
    })
    .filter((review) => review.comment);

  return {
    companyName,
    tagline: company.tagline || "",
    about: (company.aboutCompany || "").trim(),
    logo: imageUrl(branding.logo),

    founder: {
      name: branding.founderName || "",
      designation: branding.founderDesignation || "",
      bio: branding.founderBio || "",
      photo: imageUrl(branding.founderPhoto)
    },

    services: entries(work.services),
    portfolio: entries(work.portfolio),
    gallery: (work.gallery || []).map(imageUrl).filter(Boolean),

    stats: [
      { label: "Total Projects Completed", value: stats.totalProjects },
      { label: "Total Clients Served", value: stats.totalClients }
    ].filter((stat) => isCount(stat.value)),

    reviews,
    rating: readRating(reviews),

    contact: readContact(contact, extras, companyName),
    mapUrl: getGoogleMapEmbedUrl(contact.googleMapLink, contact.address),

    hours: groupHours(extras.openingHours),
    status: openStatus(extras.openingHours),

    faqs: (extras.faqs || []).filter((faq) =>
      faq.question?.trim() && faq.answer?.trim()
    )
  };
};

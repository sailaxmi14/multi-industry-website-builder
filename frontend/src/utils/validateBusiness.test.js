import test from "node:test";
import assert from "node:assert/strict";

import { mapBusinessToAPI } from "./businessMapper.js";
import { validateSection } from "./validateBusiness.js";

const businessData = () => ({
  companyInfo: {
    companyName: "Apex Hospital",
    tagline: "Care for everyone",
    industry: "Healthcare",
    aboutCompany: "A community hospital."
  },
  brandingFounder: {
    logo: "https://example.com/logo.png",
    founderName: "",
    founderPhoto: null,
    founderBio: "",
    founderDesignation: ""
  },
  servicesPortfolio: {
    services: [{ name: "Cardiology", description: "Heart care" }],
    portfolio: [],
    gallery: []
  },
  businessStats: { totalProjects: "0", totalClients: "0" },
  reviewsTestimonials: { reviews: [] },
  contactDetails: {
    phone: "9876543210",
    email: "contact@example.com",
    address: "Hyderabad",
    website: "",
    googleMapLink: "https://www.google.com/maps/place/Hyderabad",
    socialLinks: { instagram: "", facebook: "", linkedin: "" }
  },
  extras: { whatsapp: "", openingHours: [], faqs: [] }
});

test("Basic form accepts missing founder name, photo and bio", () => {
  const data = businessData();

  assert.equal(validateSection(1, data), "");
});

test("Basic form still requires the company logo", () => {
  const data = businessData();
  data.brandingFounder.logo = null;

  assert.equal(validateSection(1, data), "Upload your company logo.");
});

test("Map a Basic profile without founder information", () => {
  const result = mapBusinessToAPI(businessData());

  assert.equal(result.founderName, "");
  assert.equal(Object.hasOwn(result, "founderPhotoUrl"), false);
  assert.equal(result.aboutFounder, "");
});

test("Map Standard founder profile details when provided", () => {
  const data = businessData();
  data.brandingFounder.founderName = "Ravi Kumar";
  data.brandingFounder.founderPhoto = "https://example.com/founder.jpg";
  data.brandingFounder.founderBio = "Hospital founder and director.";

  const result = mapBusinessToAPI(data);

  assert.equal(result.founderName, "Ravi Kumar");
  assert.equal(result.founderPhotoUrl, "https://example.com/founder.jpg");
  assert.equal(result.aboutFounder, "Hospital founder and director.");
});
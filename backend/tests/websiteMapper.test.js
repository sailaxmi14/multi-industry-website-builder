import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

import BusinessProfile from "../models/BusinessProfile.js";

import {
  mapWebsiteToDB,
  mapWebsiteToResponse,
  mapWebsiteUpdateToDB
} from "../utils/websiteMapper.js";

import {
  createWebsiteSchema,
  updateWebsiteSchema
} from "../validators/websiteValidator.js";

const validWebsite = {
  companyName: "Apex Hospital",

  tagline: "Your Health Our Priority",

  industry: "hospital",

  aboutCompany: "Providing quality healthcare services.",

  logoUrl: "https://example.com/logo.png",

  founderName: "Ravi Kumar",

  founderDesignation: "Managing Director",

  founderPhotoUrl: "https://example.com/founder.jpg",

  aboutFounder: "Experienced healthcare professional.",

  services: [
    {
      title: "Cardiology",
      description: "Heart care and treatment",
      imageUrl: "https://example.com/service.jpg"
    }
  ],

  portfolio: [
    {
      title: "Healthcare Project",
      description: "Completed healthcare project",
      imageUrl: "https://example.com/project.jpg"
    }
  ],

  galleryImages: [
    "https://example.com/gallery1.jpg",
    "https://example.com/gallery2.jpg"
  ],

  totalProjects: 100,

  totalClients: 500,

  reviews: [
    {
      name: "Ravi",
      comment: "Excellent service",
      rating: 5
    }
  ],

  googleMapLink: "https://www.google.com/maps/place/Hyderabad",

  phone: "9876543210",

  email: "contact@example.com",

  address: "Gachibowli, Hyderabad",

  socialLinks: {
    website: "https://example.com",
    facebook: "https://www.facebook.com/apexhospital",
    instagram: "https://www.instagram.com/apexhospital",
    linkedin: "https://www.linkedin.com/company/apexhospital"
  }
};

function createTestWebsite() {
  const data = createWebsiteSchema.parse(validWebsite);

  return new BusinessProfile({
    ...mapWebsiteToDB(data),
    userId: new mongoose.Types.ObjectId()
  });
}

test("Map company name correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.companyName, "Apex Hospital");
});

test("Map hospital industry to Healthcare", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.industry, "Healthcare");
});

test("Map IT industry correctly", () => {
  const result = mapWebsiteToDB({
    ...validWebsite,
    industry: "it"
  });

  assert.equal(result.industry, "IT & Software");
});

test("Map real estate industry correctly", () => {
  const result = mapWebsiteToDB({
    ...validWebsite,
    industry: "real-estate"
  });

  assert.equal(result.industry, "Real Estate");
});

test("Map restaurant industry correctly", () => {
  const result = mapWebsiteToDB({
    ...validWebsite,
    industry: "restaurant"
  });

  assert.equal(result.industry, "Restaurant");
});

test("Map company description and logo correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.about, validWebsite.aboutCompany);
  assert.equal(result.logo, validWebsite.logoUrl);
});

test("Map founder details correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.founder.name, "Ravi Kumar");
  assert.equal(result.founder.designation, "Managing Director");
  assert.equal(result.founder.image, validWebsite.founderPhotoUrl);
  assert.equal(result.founder.description, validWebsite.aboutFounder);
});

test("Map service details correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.services[0].name, "Cardiology");
  assert.equal(
    result.services[0].image,
    validWebsite.services[0].imageUrl
  );
});

test("Map portfolio details correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.portfolio[0].title, "Healthcare Project");

  assert.equal(
    result.portfolio[0].image,
    validWebsite.portfolio[0].imageUrl
  );
});

test("Map gallery images correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.deepEqual(result.gallery, validWebsite.galleryImages);
});

test("Convert statistics into database string format", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.statistics[0].label, "Total Projects");
  assert.equal(result.statistics[0].value, "100");

  assert.equal(result.statistics[1].label, "Total Clients");
  assert.equal(result.statistics[1].value, "500");
});

test("Map reviews and ratings correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.reviews[0].customerName, "Ravi");
  assert.equal(result.reviews[0].comment, "Excellent service");
  assert.equal(result.reviews[0].rating, 5);
});

test("Map Google Maps location correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.mapLocation, validWebsite.googleMapLink);
});

test("Map contact details correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.equal(result.contact.phone, validWebsite.phone);
  assert.equal(result.contact.email, validWebsite.email);
  assert.equal(result.contact.address, validWebsite.address);
});

test("Map social media links correctly", () => {
  const result = mapWebsiteToDB(validWebsite);

  assert.deepEqual(result.socialLinks, validWebsite.socialLinks);
});
test("Mapped data passes BusinessProfile model validation", async () => {
  const website = createTestWebsite();

  await assert.doesNotReject(
    () => website.validate()
  );
});

test("New website is unpaid and unpublished by default", () => {
  const website = createTestWebsite();

  assert.equal(website.isPaid, false);
  assert.equal(website.isPublished, false);
});

test("Convert database industry to frontend format", () => {
  const website = createTestWebsite();

  const result = mapWebsiteToResponse(website);

  assert.equal(result.industry, "hospital");
});

test("Convert database statistics into numbers", () => {
  const website = createTestWebsite();

  const result = mapWebsiteToResponse(website);

  assert.equal(result.totalProjects, 100);
  assert.equal(result.totalClients, 500);
  assert.equal(typeof result.totalProjects, "number");
  assert.equal(typeof result.totalClients, "number");
});

test("Return zero when statistics are empty", () => {
  const website = createTestWebsite();

  website.statistics = [];

  const result = mapWebsiteToResponse(website);

  assert.equal(result.totalProjects, 0);
  assert.equal(result.totalClients, 0);
});

test("Preserve business details during round-trip mapping", () => {
  const website = createTestWebsite();

  const result = mapWebsiteToResponse(website);

  assert.equal(result.companyName, validWebsite.companyName);
  assert.equal(result.logoUrl, validWebsite.logoUrl);
  assert.equal(result.aboutCompany, validWebsite.aboutCompany);
  assert.equal(result.founderName, validWebsite.founderName);

  assert.deepEqual(result.services, validWebsite.services);
  assert.deepEqual(result.portfolio, validWebsite.portfolio);
  assert.deepEqual(result.reviews, validWebsite.reviews);
  assert.deepEqual(result.socialLinks, validWebsite.socialLinks);
});

test("Update only phone number", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    phone: "9123456789"
  });

  assert.equal(website.contact.phone, "9123456789");
  assert.equal(website.contact.email, validWebsite.email);
  assert.equal(website.contact.address, validWebsite.address);
});

test("Preserve every founder field during an unrelated edit", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, { tagline: "Care with compassion" });

  assert.equal(website.founder.name, validWebsite.founderName);
  assert.equal(website.founder.designation, validWebsite.founderDesignation);
  assert.equal(website.founder.image, validWebsite.founderPhotoUrl);
  assert.equal(website.founder.description, validWebsite.aboutFounder);
});
test("Update company name without changing slug", () => {
  const website = createTestWebsite();

  website.slug = "apex-hospital";

  mapWebsiteUpdateToDB(website, {
    companyName: "New Apex Hospital"
  });

  assert.equal(website.companyName, "New Apex Hospital");
  assert.equal(website.slug, "apex-hospital");
});

test("Update industry correctly", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    industry: "restaurant"
  });

  assert.equal(website.industry, "Restaurant");
});

test("Update founder name without losing founder photo", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    founderName: "Sai Kumar"
  });

  assert.equal(website.founder.name, "Sai Kumar");
  assert.equal(website.founder.image, validWebsite.founderPhotoUrl);
});

test("Update total projects to zero", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    totalProjects: 0
  });

  assert.equal(website.statistics[0].value, "0");
  assert.equal(website.statistics[1].value, "500");
});

test("Add missing statistic during update", () => {
  const website = createTestWebsite();

  website.statistics = [];

  mapWebsiteUpdateToDB(website, {
    totalClients: 250
  });

  assert.equal(website.statistics.length, 1);
  assert.equal(website.statistics[0].label, "Total Clients");
  assert.equal(website.statistics[0].value, "250");
});

test("Preserve gallery during unrelated update", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    tagline: "Updated Tagline"
  });

  assert.equal(website.gallery.length, 2);
  assert.equal(website.gallery[0], validWebsite.galleryImages[0]);
});

test("Clear gallery images intentionally", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    galleryImages: []
  });

  assert.equal(website.gallery.length, 0);
});

test("Update Instagram without losing Facebook", () => {
  const website = createTestWebsite();

  const data = updateWebsiteSchema.parse({
    socialLinks: {
      instagram: "https://www.instagram.com/newprofile"
    }
  });

  mapWebsiteUpdateToDB(website, data);

  assert.equal(
    website.socialLinks.instagram,
    "https://www.instagram.com/newprofile"
  );

  assert.equal(
    website.socialLinks.facebook,
    validWebsite.socialLinks.facebook
  );
});

test("Update services correctly", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    services: [
      {
        title: "Neurology",
        description: "Brain treatment"
      }
    ]
  });

  assert.equal(website.services[0].name, "Neurology");
  assert.equal(website.services[0].description, "Brain treatment");
});

test("Clear portfolio and reviews intentionally", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    portfolio: [],
    reviews: []
  });

  assert.equal(website.portfolio.length, 0);
  assert.equal(website.reviews.length, 0);
});

test("Ignore unauthorized ownership changes", () => {
  const website = createTestWebsite();

  const originalUserId = website.userId.toString();

  mapWebsiteUpdateToDB(website, {
    userId: new mongoose.Types.ObjectId()
  });

  assert.equal(website.userId.toString(), originalUserId);
});

test("Ignore unauthorized payment and publication changes", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, {
    isPaid: true,
    isPublished: true,
    selectedPlan: "Premium",
    price: 3999,
    slug: "unauthorized-slug"
  });

  assert.equal(website.isPaid, false);
  assert.equal(website.isPublished, false);
  assert.equal(website.selectedPlan, undefined);
  assert.equal(website.price, undefined);
  assert.equal(website.slug, undefined);
});

test("Ignore protected fields during website creation", () => {
  const result = mapWebsiteToDB({
    ...validWebsite,
    userId: "unauthorized-user",
    isPaid: true,
    isPublished: true,
    price: 1,
    selectedPlan: "Premium",
    slug: "unauthorized-slug"
  });

  assert.equal(result.userId, undefined);
  assert.equal(result.isPaid, undefined);
  assert.equal(result.isPublished, undefined);
  assert.equal(result.price, undefined);
  assert.equal(result.selectedPlan, undefined);
  assert.equal(result.slug, undefined);
});

const extras = {
  whatsapp: "+919876543210",
  openingHours: [
    { day: "mon", open: "09:00", close: "18:00" },
    { day: "sat", open: "18:00", close: "02:00" }
  ],
  faqs: [{ question: "Is there parking?", answer: "Yes, it is free." }]
};

const pickExtras = ({ whatsapp, openingHours, faqs }) =>
  ({ whatsapp, openingHours, faqs });

test("Extras survive the way to the database and back", () => {
  const data = createWebsiteSchema.parse({ ...validWebsite, ...extras });

  const website = new BusinessProfile({
    ...mapWebsiteToDB(data),
    userId: new mongoose.Types.ObjectId()
  });

  assert.deepEqual(pickExtras(mapWebsiteToResponse(website)), extras);
});

test("Websites saved before the extras existed still work", () => {
  assert.deepEqual(
    pickExtras(mapWebsiteToResponse({ industry: "Healthcare" })),
    { whatsapp: undefined, openingHours: [], faqs: [] }
  );
});

test("Update and clear the extras", () => {
  const website = createTestWebsite();

  mapWebsiteUpdateToDB(website, updateWebsiteSchema.parse(extras));
  assert.deepEqual(pickExtras(mapWebsiteToResponse(website)), extras);

  // An update without the extras leaves them alone
  mapWebsiteUpdateToDB(website, { tagline: "New tagline" });
  assert.deepEqual(pickExtras(mapWebsiteToResponse(website)), extras);

  const empty = { whatsapp: "", openingHours: [], faqs: [] };

  mapWebsiteUpdateToDB(website, updateWebsiteSchema.parse(empty));
  assert.deepEqual(pickExtras(mapWebsiteToResponse(website)), empty);
});

// Design

const design = { primaryColor: "#1976D2", font: "elegant" };

function createDesignedWebsite() {
  const website = createTestWebsite();
  website.design = design;

  return website;
}

test("Save and return only the design fields that are set", () => {
  const website = new BusinessProfile(
    mapWebsiteToDB({ ...validWebsite, design })
  );

  assert.deepEqual(website.toObject().design, design);
  assert.deepEqual(mapWebsiteToResponse(website).design, design);
});

test("Store nothing when there is no design", () => {
  for (const value of [undefined, null, {}]) {
    const website = new BusinessProfile(
      mapWebsiteToDB({ ...validWebsite, design: value })
    );

    assert.equal(Object.hasOwn(website.toObject(), "design"), false);
  }
});

test("A website saved before designs existed still works", () => {
  const website = BusinessProfile.hydrate({
    _id: new mongoose.Types.ObjectId(),
    companyName: "Apex Hospital",
    industry: "Healthcare"
  });

  assert.deepEqual(mapWebsiteToResponse(website).design, {});

  mapWebsiteUpdateToDB(website, { tagline: "New tagline" });

  assert.equal(website.isModified("design"), false);
});

test("A new design replaces the whole old one", () => {
  const website = createDesignedWebsite();

  mapWebsiteUpdateToDB(website, { design: { corners: "round" } });

  assert.deepEqual(mapWebsiteToResponse(website).design, { corners: "round" });
});

test("Clear the design with null or an empty object", () => {
  for (const value of [null, {}]) {
    const website = createDesignedWebsite();

    mapWebsiteUpdateToDB(website, { design: value });

    assert.equal(website.design, undefined);
  }
});

test("Keep the design when something else changes", () => {
  const website = createDesignedWebsite();

  // The form always sends the industry, also when it stays the same
  mapWebsiteUpdateToDB(website, { industry: "hospital", tagline: "New" });

  assert.deepEqual(mapWebsiteToResponse(website).design, design);
});

test("Another industry starts with its own look", () => {
  const website = createDesignedWebsite();

  mapWebsiteUpdateToDB(website, { industry: "restaurant" });

  assert.deepEqual(mapWebsiteToResponse(website).design, {});
});

test("Another industry can come with a new design", () => {
  const website = createDesignedWebsite();

  mapWebsiteUpdateToDB(website, {
    industry: "restaurant",
    design: { font: "friendly" }
  });

  assert.deepEqual(mapWebsiteToResponse(website).design, { font: "friendly" });
});

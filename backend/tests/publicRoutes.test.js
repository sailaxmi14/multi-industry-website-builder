import test from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";

import publicRoutes from "../routes/publicRoutes.js";

import BusinessProfile from "../models/BusinessProfile.js";
import IndustryTheme from "../models/IndustryTheme.js";

import { mapWebsiteToDB } from "../utils/websiteMapper.js";

const app = express();

app.use(express.json());
app.use("/api/public", publicRoutes);

const websiteId = "333333333333333333333333";
const userId = "111111111111111111111111";

const publicUrl = "/api/public/site/apex-hospital";

const validWebsite = {
  companyName: "Apex Hospital",
  tagline: "Trusted Healthcare for Every Family",
  industry: "hospital",

  aboutCompany:
    "Apex Hospital provides advanced healthcare services.",

  logoUrl: "https://example.com/logo.png",

  founderName: "Ravi Kumar",
  founderDesignation: "Managing Director",
  founderPhotoUrl: "https://example.com/founder.jpg",

  aboutFounder:
    "Ravi Kumar is an experienced healthcare professional.",

  services: [
    {
      title: "Cardiology",
      description: "Advanced heart care and treatment.",
      imageUrl: "https://example.com/cardiology.jpg"
    }
  ],

  portfolio: [
    {
      title: "Free Health Camp",
      description: "Organized a free healthcare camp.",
      imageUrl: "https://example.com/camp.jpg"
    }
  ],

  galleryImages: [
    "https://example.com/hospital1.jpg",
    "https://example.com/hospital2.jpg"
  ],

  totalProjects: 200,
  totalClients: 7000,

  reviews: [
    {
      name: "Sai",
      comment: "Excellent healthcare services.",
      rating: 5
    }
  ],

  googleMapLink:
    "https://www.google.com/maps/place/Hyderabad",

  phone: "9876543210",
  email: "contact@apexhospital.example",
  address: "Gachibowli, Hyderabad, Telangana",

  socialLinks: {
    website: "https://example.com",
    facebook: "https://www.facebook.com/apexhospital",
    instagram: "https://www.instagram.com/apexhospital",
    linkedin: "https://www.linkedin.com/company/apexhospital"
  }
};

const healthcareTheme = {
  industryName: "Healthcare",
  primaryColor: "#1976D2",
  secondaryColor: "#FFFFFF",
  fontFamily: "Arial",
  layout: "medical"
};

const planPrices = {
  Basic: 999,
  Standard: 1999,
  Professional: 2999,
  Premium: 3999
};

function createMockWebsite(plan = "Professional") {
  const websiteData = mapWebsiteToDB(
    structuredClone(validWebsite)
  );

  return new BusinessProfile({
    ...websiteData,
    _id: websiteId,
    userId,
    slug: "apex-hospital",
    selectedPlan: plan,
    price: planPrices[plan],
    isPaid: true,
    isPublished: true
  });
}

function setupPublicMocks(t, options = {}) {
  const website = createMockWebsite(
    options.plan || "Professional"
  );

  if (options.websiteChanges) {
    Object.assign(website, options.websiteChanges);
  }

  const findWebsite = t.mock.method(
    BusinessProfile,
    "findOne",
    async (filter) => {
      if (options.websiteError) {
        throw new Error("Website database failed");
      }

      if (options.missingWebsite) {
        return null;
      }

      if (
        filter.slug !== website.slug ||
        filter.isPaid !== website.isPaid ||
        filter.isPublished !== website.isPublished
      ) {
        return null;
      }

      return website;
    }
  );

  const findTheme = t.mock.method(
    IndustryTheme,
    "findOne",
    (filter) => ({
      select() {
        return this;
      },

      async lean() {
        if (options.themeError) {
          throw new Error("Theme database failed");
        }

        if (options.missingTheme) {
          return null;
        }

        if (filter.industryName !== website.industry) {
          return null;
        }

        return options.theme || healthcareTheme;
      }
    })
  );

  return {
    website,
    findWebsite,
    findTheme
  };
}

// Public website access tests

test("Retrieve published website without authentication", async (t) => {
  setupPublicMocks(t);

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.website.companyName,
    "Apex Hospital"
  );

  assert.equal(
    response.body.website.slug,
    "apex-hospital"
  );
});

test("Query only paid and published websites", async (t) => {
  const mocks = setupPublicMocks(t);

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  assert.deepEqual(
    mocks.findWebsite.mock.calls[0].arguments[0],
    {
      slug: "apex-hospital",
      isPaid: true,
      isPublished: true
    }
  );
});

test("Retrieve correct business information", async (t) => {
  setupPublicMocks(t);

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.companyName, validWebsite.companyName);
  assert.equal(website.tagline, validWebsite.tagline);
  assert.equal(website.industry, "hospital");
  assert.equal(website.aboutCompany, validWebsite.aboutCompany);
  assert.equal(website.logoUrl, validWebsite.logoUrl);
});

test("Retrieve business contact information", async (t) => {
  setupPublicMocks(t);

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.phone, validWebsite.phone);
  assert.equal(website.email, validWebsite.email);
  assert.equal(website.address, validWebsite.address);

  assert.equal(
    website.socialLinks.instagram,
    validWebsite.socialLinks.instagram
  );
});

test("Retrieve business services", async (t) => {
  setupPublicMocks(t);

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);
  assert.equal(response.body.website.services.length, 1);

  assert.equal(
    response.body.website.services[0].title,
    "Cardiology"
  );
});

test("Retrieve correct industry theme", async (t) => {
  const mocks = setupPublicMocks(t);

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  assert.deepEqual(response.body.theme, healthcareTheme);

  assert.deepEqual(
    mocks.findTheme.mock.calls[0].arguments[0],
    {
      industryName: "Healthcare"
    }
  );
});

test("Retrieve correct theme colors and layout", async (t) => {
  setupPublicMocks(t);

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const theme = response.body.theme;

  assert.equal(theme.primaryColor, "#1976D2");
  assert.equal(theme.secondaryColor, "#FFFFFF");
  assert.equal(theme.fontFamily, "Arial");
  assert.equal(theme.layout, "medical");
});

// Website slug tests

test("Accept uppercase website slug", async (t) => {
  setupPublicMocks(t);

  const response = await request(app)
    .get("/api/public/site/APEX-HOSPITAL");

  assert.equal(response.status, 200);
  assert.equal(response.body.website.slug, "apex-hospital");
});

test("Accept mixed-case website slug", async (t) => {
  setupPublicMocks(t);

  const response = await request(app)
    .get("/api/public/site/ApEx-HoSpItAl");

  assert.equal(response.status, 200);
  assert.equal(response.body.website.slug, "apex-hospital");
});

const invalidSlugs = [
  "apex@hospital",
  "apex_hospital",
  "apex--hospital",
  "-apex-hospital",
  "apex-hospital-",
  "apex%20hospital"
];

for (const slug of invalidSlugs) {
  test(`Reject invalid website slug ${slug}`, async (t) => {
    const mocks = setupPublicMocks(t);

    const response = await request(app)
      .get(`/api/public/site/${slug}`);

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);

    assert.equal(
      response.body.message,
      "Invalid website slug"
    );

    assert.equal(mocks.findWebsite.mock.callCount(), 0);
    assert.equal(mocks.findTheme.mock.callCount(), 0);
  });
}

test("Return 404 for unknown website slug", async (t) => {
  const mocks = setupPublicMocks(t);

  const response = await request(app)
    .get("/api/public/site/unknown-hospital");

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Website not found");

  assert.equal(mocks.findTheme.mock.callCount(), 0);
});

// Publication and payment restrictions

const restrictedWebsites = [
  {
    title: "Reject unpaid and unpublished website",
    isPaid: false,
    isPublished: false
  },
  {
    title: "Reject paid but unpublished website",
    isPaid: true,
    isPublished: false
  },
  {
    title: "Reject published but unpaid website",
    isPaid: false,
    isPublished: true
  }
];

for (const item of restrictedWebsites) {
  test(item.title, async (t) => {
    const mocks = setupPublicMocks(t, {
      websiteChanges: {
        isPaid: item.isPaid,
        isPublished: item.isPublished
      }
    });

    const response = await request(app).get(publicUrl);

    assert.equal(response.status, 404);
    assert.equal(response.body.success, false);
    assert.equal(response.body.website, undefined);

    assert.equal(mocks.findTheme.mock.callCount(), 0);
  });
}

// Basic plan tests

test("Basic plan includes common business details", async (t) => {
  setupPublicMocks(t, {
    plan: "Basic"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.companyName, "Apex Hospital");
  assert.equal(website.services.length, 1);
  assert.equal(website.phone, validWebsite.phone);
  assert.equal(website.logoUrl, validWebsite.logoUrl);
});

test("Basic plan excludes founder information", async (t) => {
  setupPublicMocks(t, {
    plan: "Basic"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.founderName, undefined);
  assert.equal(website.founderDesignation, undefined);
  assert.equal(website.founderPhotoUrl, undefined);
  assert.equal(website.aboutFounder, undefined);
});

test("Basic plan excludes statistics and Google Maps", async (t) => {
  setupPublicMocks(t, {
    plan: "Basic"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.totalProjects, undefined);
  assert.equal(website.totalClients, undefined);
  assert.equal(website.googleMapLink, undefined);
});

test("Basic plan excludes portfolio gallery and reviews", async (t) => {
  setupPublicMocks(t, {
    plan: "Basic"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.portfolio, undefined);
  assert.equal(website.galleryImages, undefined);
  assert.equal(website.reviews, undefined);
});

test("Basic plan disables Premium features", async (t) => {
  setupPublicMocks(t, {
    plan: "Basic"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);
  assert.equal(response.body.features.enhancedHero, false);
  assert.equal(response.body.features.animations, false);
});

// Standard plan tests

test("Standard plan includes founder information", async (t) => {
  setupPublicMocks(t, {
    plan: "Standard"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.founderName, "Ravi Kumar");

  assert.equal(
    website.founderDesignation,
    "Managing Director"
  );

  assert.equal(
    website.founderPhotoUrl,
    validWebsite.founderPhotoUrl
  );

  assert.equal(
    website.aboutFounder,
    validWebsite.aboutFounder
  );
});

test("Standard plan includes statistics", async (t) => {
  setupPublicMocks(t, {
    plan: "Standard"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);
  assert.equal(response.body.website.totalProjects, 200);
  assert.equal(response.body.website.totalClients, 7000);
});

test("Standard plan includes Google Maps", async (t) => {
  setupPublicMocks(t, {
    plan: "Standard"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  assert.equal(
    response.body.website.googleMapLink,
    validWebsite.googleMapLink
  );
});

test("Standard plan excludes Professional features", async (t) => {
  setupPublicMocks(t, {
    plan: "Standard"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.portfolio, undefined);
  assert.equal(website.galleryImages, undefined);
  assert.equal(website.reviews, undefined);

  assert.equal(response.body.features.enhancedHero, false);
  assert.equal(response.body.features.animations, false);
});

// Professional plan tests

test("Professional plan includes portfolio", async (t) => {
  setupPublicMocks(t, {
    plan: "Professional"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);
  assert.equal(response.body.website.portfolio.length, 1);

  assert.equal(
    response.body.website.portfolio[0].title,
    "Free Health Camp"
  );
});

test("Professional plan includes gallery images", async (t) => {
  setupPublicMocks(t, {
    plan: "Professional"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  assert.deepEqual(
    response.body.website.galleryImages,
    validWebsite.galleryImages
  );
});

test("Professional plan includes customer reviews", async (t) => {
  setupPublicMocks(t, {
    plan: "Professional"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const reviews = response.body.website.reviews;

  assert.equal(reviews.length, 1);
  assert.equal(reviews[0].name, "Sai");
  assert.equal(reviews[0].rating, 5);
  assert.equal(reviews[0].comment, "Excellent healthcare services.");
});

test("Professional plan disables Premium features", async (t) => {
  setupPublicMocks(t, {
    plan: "Professional"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  assert.equal(response.body.features.enhancedHero, false);
  assert.equal(response.body.features.animations, false);
});

// Premium plan tests

test("Premium plan enables all features", async (t) => {
  setupPublicMocks(t, {
    plan: "Premium"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const features = response.body.features;

  assert.equal(Object.keys(features).length, 15);

  for (const value of Object.values(features)) {
    assert.equal(value, true);
  }
});

test("Premium plan includes all business content", async (t) => {
  setupPublicMocks(t, {
    plan: "Premium"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);

  const website = response.body.website;

  assert.equal(website.founderName, "Ravi Kumar");
  assert.equal(website.totalProjects, 200);
  assert.equal(website.totalClients, 7000);
  assert.equal(website.portfolio.length, 1);
  assert.equal(website.galleryImages.length, 2);
  assert.equal(website.reviews.length, 1);

  assert.equal(
    website.googleMapLink,
    validWebsite.googleMapLink
  );
});

// Private information protection

const privateFields = [
  "_id",
  "id",
  "userId",
  "price",
  "isPaid",
  "isPublished",
  "transactionId",
  "createdAt",
  "updatedAt"
];

for (const field of privateFields) {
  test(`Exclude ${field} from public website`, async (t) => {
    setupPublicMocks(t);

    const response = await request(app).get(publicUrl);

    assert.equal(response.status, 200);

    assert.equal(
      Object.hasOwn(response.body.website, field),
      false
    );
  });
}

// Live update verification

test("Reflect updated business information immediately", async (t) => {
  const mocks = setupPublicMocks(t);

  const firstResponse = await request(app).get(publicUrl);

  assert.equal(firstResponse.status, 200);

  assert.equal(
    firstResponse.body.website.tagline,
    "Trusted Healthcare for Every Family"
  );

  mocks.website.tagline = "Updated Healthcare Services";

  const secondResponse = await request(app).get(publicUrl);

  assert.equal(secondResponse.status, 200);

  assert.equal(
    secondResponse.body.website.tagline,
    "Updated Healthcare Services"
  );

  assert.equal(
    secondResponse.body.website.slug,
    "apex-hospital"
  );

  assert.equal(mocks.findWebsite.mock.callCount(), 2);
});

// Error handling tests

test("Return 404 when industry theme is missing", async (t) => {
  setupPublicMocks(t, {
    missingTheme: true
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Industry theme not found"
  );
});

test("Handle website database failure", async (t) => {
  setupPublicMocks(t, {
    websiteError: true
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Failed to retrieve website"
  );

  assert.equal(response.body.error, undefined);
});

test("Handle industry theme database failure", async (t) => {
  setupPublicMocks(t, {
    themeError: true
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Failed to retrieve website"
  );

  assert.equal(response.body.error, undefined);
});
test("Return selected pricing plan in public website", async (t) => {
  setupPublicMocks(t, {
    plan: "Professional"
  });

  const response = await request(app).get(publicUrl);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.website.selectedPlan,
    "Professional"
  );
});

test("Every plan shows WhatsApp, opening hours and questions", async (t) => {
  const extras = {
    whatsapp: "+919876543210",
    openingHours: [{ day: "mon", open: "09:00", close: "18:00" }],
    faqs: [{ question: "Is there parking?", answer: "Yes, it is free." }]
  };

  setupPublicMocks(t, { plan: "Basic", websiteChanges: extras });

  const { body } = await request(app).get(publicUrl);

  for (const [field, value] of Object.entries(extras)) {
    assert.deepEqual(body.website[field], value);
  }
});

test("Hide account details in the public website", async (t) => {
  setupPublicMocks(t, { plan: "Premium" });

  const { body } = await request(app).get(publicUrl);

  for (const field of ["id", "_id", "userId", "price", "isPaid"]) {
    assert.equal(Object.hasOwn(body.website, field), false);
  }

  assert.equal(JSON.stringify(body).includes(userId), false);
});

test("Every plan shows the design of the owner", async (t) => {
  const design = { accentColor: "#FFAA00", font: "classic" };

  setupPublicMocks(t, { plan: "Basic", websiteChanges: { design } });

  const { body } = await request(app).get(publicUrl);

  assert.deepEqual(body.website.design, design);
});

test("The design is empty when the owner chose nothing", async (t) => {
  setupPublicMocks(t);

  const { body } = await request(app).get(publicUrl);

  assert.deepEqual(body.website.design, {});
});

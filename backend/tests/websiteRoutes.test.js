import "./helpers/authVersion.js";
import test, { before, after } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";

import { randomBytes } from "node:crypto";

import websiteRoutes from "../routes/websiteRoutes.js";
import BusinessProfile from "../models/BusinessProfile.js";
import SiteVisit from "../models/SiteVisit.js";

import { mapWebsiteToDB } from "../utils/websiteMapper.js";

const app = express();

app.use(express.json());
app.use("/api/website", websiteRoutes);

const originalSecret = process.env.JWT_SECRET;

const testSecret = randomBytes(32).toString("hex");

const userId = "111111111111111111111111";
const otherUserId = "222222222222222222222222";
const websiteId = "333333333333333333333333";

let token;
let otherUserToken;

before(() => {
  process.env.JWT_SECRET = testSecret;

  token = jwt.sign(
    { userId },
    testSecret,
    {
      algorithm: "HS256",
      expiresIn: "1h"
    }
  );

  otherUserToken = jwt.sign(
    { userId: otherUserId },
    testSecret,
    {
      algorithm: "HS256",
      expiresIn: "1h"
    }
  );
});

after(() => {
  if (originalSecret === undefined) {
    delete process.env.JWT_SECRET;
  } else {
    process.env.JWT_SECRET = originalSecret;
  }
});

const validWebsite = {
  companyName: "Apex Hospital",
  tagline: "Advanced Healthcare for Everyone",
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

  totalProjects: 150,
  totalClients: 5000,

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

function createMockWebsite() {
  const websiteData = mapWebsiteToDB(
    structuredClone(validWebsite)
  );

  return new BusinessProfile({
    ...websiteData,
    _id: websiteId,
    userId,
    isPaid: false,
    isPublished: false
  });
}

function mockWebsiteCreation(t) {
  t.mock.method(BusinessProfile, "findOne", async () => null);

  return t.mock.method(
    BusinessProfile,
    "create",
    async (data) => {
      return new BusinessProfile({
        ...data,
        _id: websiteId
      });
    }
  );
}

function mockWebsiteLookup(t, website) {
  t.mock.method(BusinessProfile, "deleteOne", async () => ({
    deletedCount: 0
  }));

  return t.mock.method(
    BusinessProfile,
    "findOne",
    async (filter) => {
      if (
        filter._id === websiteId &&
        filter.userId === userId
      ) {
        return website;
      }

      return null;
    }
  );
}

function mockWebsiteSave(t, website) {
  return t.mock.method(
    website,
    "save",
    async () => website
  );
}

function mockWebsiteDeletion(t, website) {
  return t.mock.method(
    BusinessProfile,
    "findOneAndDelete",
    async (filter) => {
      if (
        filter._id === websiteId &&
        filter.userId === userId
      ) {
        return website;
      }

      return null;
    }
  );
}

function mockCleanup(t) {
  return t.mock.method(
    SiteVisit, "deleteMany", async () => ({ deletedCount: 1 })
  );
}

// Create website tests

test("Create a valid business profile", async (t) => {
  const create = mockWebsiteCreation(t);

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send(validWebsite);

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.message,
    "Business profile created successfully"
  );

  assert.equal(
    response.body.website.companyName,
    "Apex Hospital"
  );

  assert.equal(response.body.website.industry, "hospital");
  assert.equal(create.mock.callCount(), 1);
});

test("Create a Basic business profile without founder details", async (t) => {
  const create = mockWebsiteCreation(t);
  const basicProfile = { ...validWebsite };
  delete basicProfile.founderName;
  delete basicProfile.founderDesignation;
  delete basicProfile.founderPhotoUrl;
  delete basicProfile.aboutFounder;

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send(basicProfile);

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.equal(response.body.website.founderName, undefined);
  assert.equal(response.body.website.founderPhotoUrl, undefined);
  assert.equal(response.body.website.aboutFounder, undefined);
  assert.equal(create.mock.callCount(), 1);
});
test("Assign authenticated user as website owner", async (t) => {
  const create = mockWebsiteCreation(t);

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send(validWebsite);

  assert.equal(response.status, 201);

  const savedData = create.mock.calls[0].arguments[0];

  assert.equal(savedData.userId, userId);
});

test("Create unpaid and unpublished website", async (t) => {
  const create = mockWebsiteCreation(t);

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send(validWebsite);

  assert.equal(response.status, 201);

  const savedData = create.mock.calls[0].arguments[0];

  assert.equal(savedData.isPaid, false);
  assert.equal(savedData.isPublished, false);

  assert.equal(response.body.website.isPaid, false);
  assert.equal(response.body.website.isPublished, false);
});

test("Final creation turns the user's draft into a website", async (t) => {
  const draft = new BusinessProfile({
    _id: websiteId,
    userId,
    isDraft: true,
    draftData: { currentStep: 2 }
  });
  const lookup = t.mock.method(
    BusinessProfile,
    "findOne",
    async () => draft
  );
  const save = mockWebsiteSave(t, draft);
  const create = t.mock.method(BusinessProfile, "create", async () => {
    throw new Error("A second profile should not be created");
  });

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send(validWebsite);

  assert.equal(response.status, 201);
  assert.equal(response.body.website.id, websiteId);
  assert.equal(draft.isDraft, false);
  assert.equal(draft.companyName, validWebsite.companyName);
  assert.equal(draft.draftData, undefined);
  assert.equal(lookup.mock.callCount(), 1);
  assert.equal(save.mock.callCount(), 1);
  assert.equal(create.mock.callCount(), 0);
});

test("Reject empty business profile", async (t) => {
  const create = mockWebsiteCreation(t);

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Validation failed");
  assert.ok(response.body.errors.length > 0);

  assert.equal(create.mock.callCount(), 0);
});

test("Reject unsupported business industry", async (t) => {
  const create = mockWebsiteCreation(t);

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send({
      ...validWebsite,
      industry: "education"
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(create.mock.callCount(), 0);
});

test("Reject invalid company name", async (t) => {
  const create = mockWebsiteCreation(t);

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send({
      ...validWebsite,
      companyName: "   "
    });

  assert.equal(response.status, 400);

  assert.ok(
    response.body.errors.some(
      (error) => error.field === "companyName"
    )
  );

  assert.equal(create.mock.callCount(), 0);
});

// Retrieve websites tests

test("Retrieve all owned business profiles", async (t) => {
  const website = createMockWebsite();

  const sort = t.mock.fn(async () => [website]);

  const find = t.mock.method(
    BusinessProfile,
    "find",
    () => ({ sort })
  );

  const response = await request(app)
    .get("/api/website")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 1);
  assert.equal(response.body.websites.length, 1);

  assert.deepEqual(
    find.mock.calls[0].arguments[0],
    { userId, isDraft: { $ne: true } }
  );

  assert.deepEqual(
    sort.mock.calls[0].arguments[0],
    { createdAt: -1 }
  );
});

test("Return empty array when no profiles exist", async (t) => {
  t.mock.method(BusinessProfile, "find", () => ({
    sort: async () => []
  }));

  const response = await request(app)
    .get("/api/website")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.count, 0);
  assert.deepEqual(response.body.websites, []);
});

test("Retrieve business profile by ID", async (t) => {
  const website = createMockWebsite();

  const lookup = mockWebsiteLookup(t, website);

  const response = await request(app)
    .get(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  assert.equal(response.body.website.id, websiteId);
  assert.equal(response.body.website.companyName, "Apex Hospital");

  assert.deepEqual(
    lookup.mock.calls[0].arguments[0],
    { _id: websiteId, userId, isDraft: { $ne: true } }
  );
});

test("Reject invalid website ID during retrieval", async (t) => {
  const lookup = mockWebsiteLookup(t, null);

  const response = await request(app)
    .get("/api/website/123")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Invalid website ID");

  assert.equal(lookup.mock.callCount(), 0);
});

test("Return 404 for missing business profile", async (t) => {
  mockWebsiteLookup(t, null);

  const response = await request(app)
    .get(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Website not found");
});

test("Prevent access to another user's profile", async (t) => {
  const website = createMockWebsite();

  const lookup = mockWebsiteLookup(t, website);

  const response = await request(app)
    .get(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${otherUserToken}`);

  assert.equal(response.status, 404);
  assert.equal(response.body.website, undefined);

  assert.deepEqual(
    lookup.mock.calls[0].arguments[0],
    {
      _id: websiteId,
      userId: otherUserId,
      isDraft: { $ne: true }
    }
  );
});

// Update website tests

test("Update business profile phone number", async (t) => {
  const website = createMockWebsite();

  mockWebsiteLookup(t, website);

  const save = mockWebsiteSave(t, website);

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({
      phone: "9123456789"
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.message,
    "Business profile updated successfully"
  );

  assert.equal(response.body.website.phone, "9123456789");
  assert.equal(save.mock.callCount(), 1);
});

test("Preserve existing fields during partial update", async (t) => {
  const website = createMockWebsite();

  mockWebsiteLookup(t, website);
  mockWebsiteSave(t, website);

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({
      tagline: "Trusted Healthcare"
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.website.tagline, "Trusted Healthcare");

  assert.equal(
    response.body.website.companyName,
    validWebsite.companyName
  );

  assert.equal(response.body.website.phone, validWebsite.phone);

  assert.deepEqual(
    response.body.website.galleryImages,
    validWebsite.galleryImages
  );
  assert.equal(response.body.website.founderName, validWebsite.founderName);
  assert.equal(response.body.website.founderPhotoUrl, validWebsite.founderPhotoUrl);
  assert.equal(response.body.website.aboutFounder, validWebsite.aboutFounder);
});

test("Update business statistics to zero", async (t) => {
  const website = createMockWebsite();

  mockWebsiteLookup(t, website);
  mockWebsiteSave(t, website);

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({
      totalProjects: 0,
      totalClients: 0
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.website.totalProjects, 0);
  assert.equal(response.body.website.totalClients, 0);
});

test("Clear gallery images intentionally", async (t) => {
  const website = createMockWebsite();

  mockWebsiteLookup(t, website);
  mockWebsiteSave(t, website);

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({
      galleryImages: []
    });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body.website.galleryImages, []);
});

test("Preserve published website slug after name change", async (t) => {
  const website = createMockWebsite();

  website.slug = "apex-hospital";
  website.isPaid = true;
  website.isPublished = true;
  website.selectedPlan = "Professional";
  website.price = 2999;

  mockWebsiteLookup(t, website);
  mockWebsiteSave(t, website);

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({
      companyName: "Apex Medical Center"
    });

  assert.equal(response.status, 200);

  assert.equal(
    response.body.website.companyName,
    "Apex Medical Center"
  );

  assert.equal(response.body.website.slug, "apex-hospital");
  assert.equal(response.body.website.isPaid, true);
  assert.equal(response.body.website.isPublished, true);

  assert.equal(
    response.body.website.selectedPlan,
    "Professional"
  );

  assert.equal(response.body.website.price, 2999);
});

test("Reject empty update request", async (t) => {
  const lookup = mockWebsiteLookup(t, null);

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Validation failed");

  assert.equal(lookup.mock.callCount(), 0);
});

test("Reject invalid website ID during update", async (t) => {
  const lookup = mockWebsiteLookup(t, null);

  const response = await request(app)
    .put("/api/website/invalid-id")
    .set("Authorization", `Bearer ${token}`)
    .send({
      phone: "9123456789"
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Invalid website ID");

  assert.equal(lookup.mock.callCount(), 0);
});

test("Reject update for missing website", async (t) => {
  mockWebsiteLookup(t, null);

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({
      phone: "9123456789"
    });

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Website not found");
});

test("Prevent updating another user's website", async (t) => {
  const website = createMockWebsite();

  const lookup = mockWebsiteLookup(t, website);
  const save = mockWebsiteSave(t, website);

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${otherUserToken}`)
    .send({
      companyName: "Unauthorized Change"
    });

  assert.equal(response.status, 404);
  assert.equal(save.mock.callCount(), 0);

  assert.deepEqual(
    lookup.mock.calls[0].arguments[0],
    {
      _id: websiteId,
      userId: otherUserId
    }
  );
});

// Protected field tests

const protectedFields = {
  userId: otherUserId,
  isPaid: true,
  isPublished: true,
  slug: "unauthorized-slug",
  selectedPlan: "Premium",
  price: 1
};

for (const [field, value] of Object.entries(protectedFields)) {
  test(`Reject unauthorized ${field} during update`, async (t) => {
    const lookup = mockWebsiteLookup(t, null);

    const response = await request(app)
      .put(`/api/website/${websiteId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        phone: "9123456789",
        [field]: value
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.equal(response.body.message, "Validation failed");

    assert.equal(lookup.mock.callCount(), 0);
  });

  test(`Reject unauthorized ${field} during creation`, async (t) => {
    const create = mockWebsiteCreation(t);

    const response = await request(app)
      .post("/api/website")
      .set("Authorization", `Bearer ${token}`)
      .send({
        ...validWebsite,
        [field]: value
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);

    assert.equal(create.mock.callCount(), 0);
  });
}

// Delete website tests

test("Delete owned business profile", async (t) => {
  const website = createMockWebsite();

  const remove = mockWebsiteDeletion(t, website);
  const cleanup = mockCleanup(t);

  const response = await request(app)
    .delete(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.message,
    "Business profile deleted successfully"
  );

  assert.deepEqual(
    remove.mock.calls[0].arguments[0],
    { _id: websiteId, userId }
  );

  // Legacy visit records are cleaned up as well.
  assert.equal(cleanup.mock.callCount(), 1);
  const filter = cleanup.mock.calls[0].arguments[0];
  assert.deepEqual(Object.keys(filter), ["businessProfileId"]);
  assert.equal(String(filter.businessProfileId), websiteId);
});

test("Deletion succeeds when legacy visit cleanup fails", async (t) => {
  mockWebsiteDeletion(t, createMockWebsite());

  const logged = t.mock.method(console, "error", () => {});

  const deleteVisits = t.mock.method(SiteVisit, "deleteMany", async () => {
    throw new Error("Database failed");
  });

  const response = await request(app)
    .delete(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(deleteVisits.mock.callCount(), 1);
  assert.equal(logged.mock.callCount(), 1);
});

test("Reject invalid website ID during deletion", async (t) => {
  const remove = mockWebsiteDeletion(t, null);
  const cleanup = mockCleanup(t);

  const response = await request(app)
    .delete("/api/website/123")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Invalid website ID");

  assert.equal(remove.mock.callCount(), 0);
  assert.equal(cleanup.mock.callCount(), 0);
});

test("Return 404 when deleting missing website", async (t) => {
  mockWebsiteDeletion(t, null);
  const cleanup = mockCleanup(t);

  const response = await request(app)
    .delete(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Website not found");
  assert.equal(cleanup.mock.callCount(), 0);
});

test("Prevent deleting another user's website", async (t) => {
  const website = createMockWebsite();

  const remove = mockWebsiteDeletion(t, website);

  const response = await request(app)
    .delete(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${otherUserToken}`);

  assert.equal(response.status, 404);

  assert.deepEqual(
    remove.mock.calls[0].arguments[0],
    {
      _id: websiteId,
      userId: otherUserId
    }
  );
});

// Authentication tests

const protectedRoutes = [
  { method: "post", path: "/api/website" },
  { method: "get", path: "/api/website" },
  { method: "get", path: `/api/website/${websiteId}` },
  { method: "put", path: `/api/website/${websiteId}` },
  { method: "patch", path: `/api/website/${websiteId}/visibility` },
  { method: "delete", path: `/api/website/${websiteId}` }
];

for (const route of protectedRoutes) {
  test(
    `Reject unauthenticated ${route.method.toUpperCase()} ${route.path}`,
    async (t) => {
      const create = t.mock.method(BusinessProfile, "create", async () => null);
      const lookup = t.mock.method(BusinessProfile, "findOne", async () => null);
      const remove = mockWebsiteDeletion(t, null);

      const find = t.mock.method(BusinessProfile, "find", () => ({
        sort: async () => []
      }));

      const response = await request(app)
        [route.method](route.path);

      assert.equal(response.status, 401);
      assert.equal(response.body.success, false);

      assert.equal(
        response.body.message,
        "Authentication required"
      );

      assert.equal(create.mock.callCount(), 0);
      assert.equal(lookup.mock.callCount(), 0);
      assert.equal(remove.mock.callCount(), 0);
      assert.equal(find.mock.callCount(), 0);
    }
  );
}

// Database error handling tests

test("Handle database validation failure", async (t) => {
  t.mock.method(BusinessProfile, "findOne", async () => null);
  t.mock.method(BusinessProfile, "create", async () => {
    const error = new Error("Invalid model data");
    error.name = "ValidationError";
    throw error;
  });

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send(validWebsite);

  assert.equal(response.status, 400);

  assert.equal(
    response.body.message,
    "Invalid business profile data"
  );
});

test("Handle duplicate database record", async (t) => {
  t.mock.method(BusinessProfile, "findOne", async () => null);
  t.mock.method(BusinessProfile, "create", async () => {
    const error = new Error("Duplicate record");
    error.code = 11000;
    throw error;
  });

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send(validWebsite);

  assert.equal(response.status, 409);

  assert.equal(
    response.body.message,
    "A duplicate business record already exists"
  );
});

test("Handle website version conflict", async (t) => {
  const website = createMockWebsite();

  mockWebsiteLookup(t, website);

  t.mock.method(website, "save", async () => {
    const error = new Error("Version conflict");
    error.name = "VersionError";
    throw error;
  });

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({
      tagline: "Updated tagline"
    });

  assert.equal(response.status, 409);

  assert.equal(
    response.body.message,
    "Website was modified. Please refresh and try again"
  );
});

test("Handle database failure during website creation", async (t) => {
  t.mock.method(BusinessProfile, "findOne", async () => null);
  t.mock.method(BusinessProfile, "create", async () => {
    throw new Error("Database failure");
  });

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send(validWebsite);

  assert.equal(response.status, 500);
  assert.equal(response.body.message, "Internal server error");
  assert.equal(response.body.error, undefined);
});

test("Handle database failure during website listing", async (t) => {
  t.mock.method(BusinessProfile, "find", () => ({
    sort: async () => {
      throw new Error("Database failure");
    }
  }));

  const response = await request(app)
    .get("/api/website")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 500);
  assert.equal(response.body.message, "Internal server error");
});

test("Handle database failure during website retrieval", async (t) => {
  t.mock.method(BusinessProfile, "findOne", async () => {
    throw new Error("Database failure");
  });

  const response = await request(app)
    .get(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 500);
  assert.equal(response.body.message, "Internal server error");
});

test("Handle database failure during website update", async (t) => {
  const website = createMockWebsite();

  mockWebsiteLookup(t, website);

  t.mock.method(website, "save", async () => {
    throw new Error("Database failure");
  });

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({
      phone: "9123456789"
    });

  assert.equal(response.status, 500);
  assert.equal(response.body.message, "Internal server error");
});

test("Handle database failure during website deletion", async (t) => {
  t.mock.method(
    BusinessProfile,
    "findOneAndDelete",
    async () => {
      throw new Error("Database failure");
    }
  );

  const response = await request(app)
    .delete(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 500);
  assert.equal(response.body.message, "Internal server error");
});

// Visibility tests

function visibilityRequest(authToken = token, id = websiteId) {
  return request(app)
    .patch(`/api/website/${id}/visibility`)
    .set("Authorization", `Bearer ${authToken}`);
}

for (const isPublished of [false, true]) {
  test(`Set a paid website to isPublished: ${isPublished}`, async (t) => {
    const website = createMockWebsite();

    website.isPaid = true;
    website.isPublished = !isPublished;
    website.slug = "apex-hospital";

    mockWebsiteLookup(t, website);
    const save = mockWebsiteSave(t, website);

    const response = await visibilityRequest().send({ isPublished });

    assert.equal(response.status, 200);
    assert.equal(response.body.website.isPublished, isPublished);
    assert.equal(response.body.website.isPaid, true);
    assert.equal(response.body.website.slug, "apex-hospital");
    assert.equal(save.mock.callCount(), 1);
  });
}

test("An unpaid website cannot be published", async (t) => {
  const website = createMockWebsite();

  mockWebsiteLookup(t, website);
  const save = mockWebsiteSave(t, website);

  const response = await visibilityRequest().send({ isPublished: true });

  assert.equal(response.status, 409);
  assert.equal(website.isPublished, false);
  assert.equal(save.mock.callCount(), 0);
});

test("Another user cannot change the visibility", async (t) => {
  const website = createMockWebsite();

  website.isPaid = true;

  const lookup = mockWebsiteLookup(t, website);
  const save = mockWebsiteSave(t, website);

  const response = await visibilityRequest(otherUserToken)
    .send({ isPublished: false });

  assert.equal(response.status, 404);
  assert.equal(save.mock.callCount(), 0);

  assert.deepEqual(
    lookup.mock.calls[0].arguments[0],
    { _id: websiteId, userId: otherUserId }
  );
});

const invalidVisibility = [
  ["an empty body", {}],
  ["a text value", { isPublished: "true" }],
  ["an extra field", { isPublished: true, isPaid: true }]
];

for (const [name, body] of invalidVisibility) {
  test(`Reject a visibility change with ${name}`, async (t) => {
    const lookup = mockWebsiteLookup(t, null);

    const response = await visibilityRequest().send(body);

    assert.equal(response.status, 400);
    assert.equal(lookup.mock.callCount(), 0);
  });
}

test("Reject a visibility change with an invalid ID", async (t) => {
  const lookup = mockWebsiteLookup(t, null);

  const response = await visibilityRequest(token, "123")
    .send({ isPublished: true });

  assert.equal(response.status, 400);
  assert.equal(lookup.mock.callCount(), 0);
});

// Design tests

const design = { primaryColor: "#1976D2", corners: "round" };

test("Create a business profile with a design", async (t) => {
  mockWebsiteCreation(t);

  const response = await request(app)
    .post("/api/website")
    .set("Authorization", `Bearer ${token}`)
    .send({ ...validWebsite, design });

  assert.equal(response.status, 201);
  assert.deepEqual(response.body.website.design, design);
});

const designUpdates = [
  ["Replace the design", { design: { font: "strong" } }, { font: "strong" }],
  ["Clear the design", { design: null }, {}],
  ["Clear the design with a new industry", { industry: "it" }, {}],
  ["Keep the design with a new phone number", { phone: "9123456789" }, design]
];

for (const [name, changes, expected] of designUpdates) {
  test(name, async (t) => {
    const website = createMockWebsite();
    website.design = design;

    mockWebsiteLookup(t, website);
    mockWebsiteSave(t, website);

    const response = await request(app)
      .put(`/api/website/${websiteId}`)
      .set("Authorization", `Bearer ${token}`)
      .send(changes);

    assert.equal(response.status, 200);
    assert.deepEqual(response.body.website.design, expected);
  });
}

test("Reject an invalid design and name the field", async (t) => {
  const lookup = mockWebsiteLookup(t, createMockWebsite());

  const response = await request(app)
    .put(`/api/website/${websiteId}`)
    .set("Authorization", `Bearer ${token}`)
    .send({ design: { primaryColor: "red" } });

  assert.equal(response.status, 400);
  assert.equal(response.body.errors[0].field, "design.primaryColor");
  assert.equal(lookup.mock.callCount(), 0);
});

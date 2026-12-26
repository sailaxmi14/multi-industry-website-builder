import "./helpers/authVersion.js";
import test, { after, before } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";
import { randomBytes } from "node:crypto";

import BusinessProfile from "../models/BusinessProfile.js";
import businessProfileRoutes from "../routes/businessProfileRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/business-profiles", businessProfileRoutes);

const originalSecret = process.env.JWT_SECRET;
const testSecret = randomBytes(32).toString("hex");
const userId = "111111111111111111111111";
let token;

before(() => {
  process.env.JWT_SECRET = testSecret;
  token = jwt.sign({ userId }, testSecret, { algorithm: "HS256" });
});

after(() => {
  if (originalSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalSecret;
});

test("draft endpoints require an authenticated user", async () => {
  const response = await request(app).get("/api/business-profiles/draft");

  assert.equal(response.status, 401);
});

test("POST draft creates an incomplete profile owned by the authenticated user", async (t) => {
  const lookup = t.mock.method(BusinessProfile, "findOne", async () => null);
  const create = t.mock.method(BusinessProfile, "create", async (data) =>
    new BusinessProfile({ ...data, _id: "333333333333333333333333" })
  );

  const response = await request(app)
    .post("/api/business-profiles/draft")
    .set("Authorization", `Bearer ${token}`)
    .send({
      draftData: {
        businessData: {
          companyInfo: { companyName: "Apex" }
        }
      }
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.draft.data.businessData.companyInfo.companyName, "Apex");
  assert.equal(create.mock.calls[0].arguments[0].userId, userId);
  assert.equal(lookup.mock.callCount(), 1);
});

test("POST draft updates the existing draft instead of creating another", async (t) => {
  const draft = {
    draftData: { currentStep: 1 },
    save: async () => draft
  };
  t.mock.method(BusinessProfile, "findOne", async () => draft);
  const create = t.mock.method(BusinessProfile, "create", async () => {
    throw new Error("An existing draft must be updated");
  });

  const response = await request(app)
    .post("/api/business-profiles/draft")
    .set("Authorization", `Bearer ${token}`)
    .send({ draftData: { reached: 3 } });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body.draft.data, {
    currentStep: 1,
    reached: 3
  });
  assert.equal(create.mock.callCount(), 0);
});

test("PUT draft preserves fields omitted from a partial update", async (t) => {
  const draft = {
    draftData: {
      businessData: {
        companyInfo: { companyName: "Apex", tagline: "Care for all" },
        businessStats: { totalClients: "20" }
      }
    },
    save: async () => draft
  };
  t.mock.method(BusinessProfile, "findOne", async () => draft);

  const response = await request(app)
    .put("/api/business-profiles/draft")
    .set("Authorization", `Bearer ${token}`)
    .send({
      draftData: {
        businessData: {
          companyInfo: { companyName: "Apex Health" }
        }
      }
    });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body.draft.data.businessData.companyInfo, {
    companyName: "Apex Health",
    tagline: "Care for all"
  });
  assert.deepEqual(response.body.draft.data.businessData.businessStats, {
    totalClients: "20"
  });
});

test("GET draft only returns the authenticated user's draft", async (t) => {
  t.mock.method(BusinessProfile, "findOne", async (filter) => {
    assert.equal(String(filter.userId), userId);
    return { draftData: { currentStep: 3 }, updatedAt: new Date() };
  });

  const response = await request(app)
    .get("/api/business-profiles/draft")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.draft.data.currentStep, 3);
});

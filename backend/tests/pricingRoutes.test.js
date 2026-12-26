import "./helpers/authVersion.js";
import test, { before, after } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";

import { randomBytes } from "node:crypto";

import pricingRoutes from "../routes/pricingRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/pricing", pricingRoutes);

const originalSecret = process.env.JWT_SECRET;

const testSecret = randomBytes(32).toString("hex");

const userId = "6b296a7e2b5e36c3da1f1537";

let token;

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
});

after(() => {
  if (originalSecret === undefined) {
    delete process.env.JWT_SECRET;
  } else {
    process.env.JWT_SECRET = originalSecret;
  }
});

test("Retrieve all four pricing plans", async () => {
  const response = await request(app)
    .get("/api/pricing")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 4);
  assert.equal(response.body.currency, "INR");
  assert.equal(response.body.plans.length, 4);
});

const expectedPlans = [
  { name: "Basic", price: 999 },
  { name: "Standard", price: 1999 },
  { name: "Professional", price: 2999 },
  { name: "Premium", price: 3999 }
];

for (const plan of expectedPlans) {
  test(`Retrieve ${plan.name} pricing plan`, async () => {
    const response = await request(app)
      .get(`/api/pricing/${plan.name.toLowerCase()}`)
      .set("Authorization", `Bearer ${token}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.equal(response.body.currency, "INR");
    assert.equal(response.body.plan.name, plan.name);
    assert.equal(response.body.plan.price, plan.price);

    assert.ok(Array.isArray(response.body.plan.features));
    assert.ok(response.body.plan.features.length > 0);
  });
}

test("Accept uppercase pricing plan name", async () => {
  const response = await request(app)
    .get("/api/pricing/PREMIUM")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.plan.name, "Premium");
  assert.equal(response.body.plan.price, 3999);
});

test("Accept mixed-case pricing plan name", async () => {
  const response = await request(app)
    .get("/api/pricing/PrOfEsSiOnAl")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.plan.name, "Professional");
  assert.equal(response.body.plan.price, 2999);
});

test("Reject unsupported pricing plan", async () => {
  const response = await request(app)
    .get("/api/pricing/gold")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Pricing plan not found"
  );
});

test("Reject numeric pricing plan", async () => {
  const response = await request(app)
    .get("/api/pricing/123")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
});

test("Reject pricing request without authentication", async () => {
  const response = await request(app)
    .get("/api/pricing");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Authentication required"
  );
});

test("Reject individual plan without authentication", async () => {
  const response = await request(app)
    .get("/api/pricing/basic");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("Reject invalid JWT token", async () => {
  const response = await request(app)
    .get("/api/pricing")
    .set("Authorization", "Bearer invalid-token");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("Reject expired JWT token", async () => {
  const expiredToken = jwt.sign(
    { userId },
    testSecret,
    {
      algorithm: "HS256",
      expiresIn: -60
    }
  );

  const response = await request(app)
    .get("/api/pricing")
    .set("Authorization", `Bearer ${expiredToken}`);

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("Verify all pricing amounts", async () => {
  const response = await request(app)
    .get("/api/pricing")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);

  const actualPlans = response.body.plans.map((plan) => ({
    name: plan.name,
    price: plan.price
  }));

  assert.deepEqual(actualPlans, expectedPlans);
});

test("Verify pricing features are available for every plan", async () => {
  const response = await request(app)
    .get("/api/pricing")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.plans.length, 4);

  for (const plan of response.body.plans) {
    assert.ok(Array.isArray(plan.features));
    assert.ok(plan.features.length > 0);

    for (const feature of plan.features) {
      assert.equal(typeof feature, "string");
      assert.ok(feature.trim().length > 0);
    }
  }
});
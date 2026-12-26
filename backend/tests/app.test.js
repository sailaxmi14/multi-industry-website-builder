import test from "node:test";
import assert from "node:assert/strict";

import request from "supertest";

import app from "../app.js";
import { pricingPlans } from "../config/pricing.js";
import { updateWebsiteSchema } from "../validators/websiteValidator.js";

test("Unknown API routes return JSON", async () => {
  const response = await request(app).get("/api/unknown");

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "API route not found");
});

test("Removed analytics endpoints are no longer mounted", async () => {
  const analytics = await request(app).get("/api/analytics");
  const visits = await request(app)
    .post("/api/public/site/apex-hospital/visits")
    .send({ device: "phone" });

  assert.equal(analytics.status, 404);
  assert.equal(visits.status, 404);
});

test("Removed enquiry endpoints are no longer mounted", async () => {
  const inbox = await request(app).get("/api/enquiries");
  const update = await request(app)
    .patch("/api/enquiries/333333333333333333333333")
    .send({ status: "closed" });
  const remove = await request(app)
    .delete("/api/enquiries/333333333333333333333333");
  const publicForm = await request(app)
    .post("/api/public/site/apex-hospital/enquiries")
    .send({ name: "Test", message: "Test" });

  assert.equal(inbox.status, 404);
  assert.equal(update.status, 404);
  assert.equal(remove.status, 404);
  assert.equal(publicForm.status, 404);
});

test("Malformed JSON returns a JSON 400", async () => {
  const response = await request(app)
    .post("/api/auth/login")
    .set("Content-Type", "application/json")
    .send("{bad json");

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

test("Each tier includes the features listed in the brief", () => {
  assert.deepEqual(
    pricingPlans.map((plan) => plan.features.length),
    [3, 6, 8, 9]
  );
});

test("Founder name can be cleared", () => {
  assert.equal(
    updateWebsiteSchema.safeParse({ founderName: "" }).success,
    true
  );
});

test("A slash at the end of CLIENT_URL does not block the frontend", async () => {
  const previous = process.env.CLIENT_URL;
  process.env.CLIENT_URL = "https://example.com/";

  try {
    // The address is read when app.js loads, so load a separate copy.
    const { default: deployedApp } = await import("../app.js?with-slash");

    const response = await request(deployedApp)
      .get("/api/health")
      .set("Origin", "https://example.com");

    assert.equal(
      response.headers["access-control-allow-origin"],
      "https://example.com"
    );
  } finally {
    if (previous === undefined) delete process.env.CLIENT_URL;
    else process.env.CLIENT_URL = previous;
  }
});

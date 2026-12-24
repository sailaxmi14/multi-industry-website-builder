import test from "node:test";
import assert from "node:assert/strict";

import generateSlug from "../utils/generateSlug.js";
import BusinessProfile from "../models/BusinessProfile.js";

test("Generate slug for company name", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => null);

  const slug = await generateSlug("Apex Hospital");

  assert.equal(slug, "apex-hospital");
});

test("Convert uppercase company name to lowercase", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => null);

  const slug = await generateSlug("SAI TECHNOLOGIES");

  assert.equal(slug, "sai-technologies");
});

test("Remove leading and trailing spaces", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => null);

  const slug = await generateSlug("   Apex Hospital   ");

  assert.equal(slug, "apex-hospital");
});

test("Handle multiple spaces between words", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => null);

  const slug = await generateSlug("Royal    Restaurant");

  assert.equal(slug, "royal-restaurant");
});

test("Preserve numbers in company name", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => null);

  const slug = await generateSlug("Health Care 24");

  assert.equal(slug, "health-care-24");
});

test("Remove unsupported special characters", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => null);

  const slug = await generateSlug("Apex Hospital!!!");

  assert.equal(slug, "apex-hospital");
});

test("Generate slug for real estate company", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => null);

  const slug = await generateSlug("Dream Home Properties");

  assert.equal(slug, "dream-home-properties");
});

test("Use fallback slug for unsupported characters", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => null);

  const slug = await generateSlug("!!!");

  assert.equal(slug, "business");
});

test("Generate unique slug when company name exists", async (t) => {
  const existingSlugs = ["apex-hospital"];

  t.mock.method(BusinessProfile, "exists", async ({ slug }) => {
    return existingSlugs.includes(slug)
      ? { _id: "existing-id" }
      : null;
  });

  const slug = await generateSlug("Apex Hospital");

  assert.equal(slug, "apex-hospital-2");
});

test("Handle multiple duplicate company names", async (t) => {
  const existingSlugs = [
    "apex-hospital",
    "apex-hospital-2",
    "apex-hospital-3"
  ];

  t.mock.method(BusinessProfile, "exists", async ({ slug }) => {
    return existingSlugs.includes(slug)
      ? { _id: "existing-id" }
      : null;
  });

  const slug = await generateSlug("Apex Hospital");

  assert.equal(slug, "apex-hospital-4");
});

test("Use first available numeric suffix", async (t) => {
  const existingSlugs = [
    "apex-hospital",
    "apex-hospital-2",
    "apex-hospital-4"
  ];

  t.mock.method(BusinessProfile, "exists", async ({ slug }) => {
    return existingSlugs.includes(slug)
      ? { _id: "existing-id" }
      : null;
  });

  const slug = await generateSlug("Apex Hospital");

  assert.equal(slug, "apex-hospital-3");
});

test("Handle duplicate fallback slug", async (t) => {
  t.mock.method(BusinessProfile, "exists", async ({ slug }) => {
    return slug === "business"
      ? { _id: "existing-id" }
      : null;
  });

  const slug = await generateSlug("!!!");

  assert.equal(slug, "business-2");
});

test("Reject empty company name", async () => {
  await assert.rejects(
    generateSlug(""),
    { message: "Company name is required" }
  );
});

test("Reject whitespace-only company name", async () => {
  await assert.rejects(
    generateSlug("   "),
    { message: "Company name is required" }
  );
});

test("Reject undefined company name", async () => {
  await assert.rejects(
    generateSlug(undefined),
    { message: "Company name is required" }
  );
});

test("Reject null company name", async () => {
  await assert.rejects(
    generateSlug(null),
    { message: "Company name is required" }
  );
});

test("Reject numeric company name", async () => {
  await assert.rejects(
    generateSlug(12345),
    { message: "Company name is required" }
  );
});

test("Reject object as company name", async () => {
  await assert.rejects(
    generateSlug({ name: "Apex Hospital" }),
    { message: "Company name is required" }
  );
});

test("Reject array as company name", async () => {
  await assert.rejects(
    generateSlug(["Apex Hospital"]),
    { message: "Company name is required" }
  );
});

test("Propagate database lookup errors", async (t) => {
  t.mock.method(BusinessProfile, "exists", async () => {
    throw new Error("Database lookup failed");
  });

  await assert.rejects(
    generateSlug("Apex Hospital"),
    { message: "Database lookup failed" }
  );
});
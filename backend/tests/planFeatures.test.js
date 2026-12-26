import test from "node:test";
import assert from "node:assert/strict";

import { getPlanFeatures } from "../utils/planFeatures.js";

test("Basic plan includes company information", () => {
  const features = getPlanFeatures("Basic");

  assert.equal(features.companyDetails, true);
  assert.equal(features.logo, true);
  assert.equal(features.tagline, true);
  assert.equal(features.aboutCompany, true);
});

test("Basic plan includes services and contact details", () => {
  const features = getPlanFeatures("Basic");

  assert.equal(features.services, true);
  assert.equal(features.contactDetails, true);
  assert.equal(features.industryTheme, true);
});

test("Basic plan excludes Standard features", () => {
  const features = getPlanFeatures("Basic");

  assert.equal(features.founderDetails, false);
  assert.equal(features.statistics, false);
  assert.equal(features.googleMaps, false);
});

test("Basic plan excludes Professional features", () => {
  const features = getPlanFeatures("Basic");

  assert.equal(features.portfolio, false);
  assert.equal(features.gallery, false);
  assert.equal(features.reviews, false);
});

test("Basic plan excludes Premium features", () => {
  const features = getPlanFeatures("Basic");

  assert.equal(features.enhancedHero, false);
  assert.equal(features.animations, false);
});

test("Standard plan includes founder details and statistics", () => {
  const features = getPlanFeatures("Standard");

  assert.equal(features.founderDetails, true);
  assert.equal(features.statistics, true);
  assert.equal(features.googleMaps, true);
});

test("Standard plan excludes Professional features", () => {
  const features = getPlanFeatures("Standard");

  assert.equal(features.portfolio, false);
  assert.equal(features.gallery, false);
  assert.equal(features.reviews, false);
});

test("Standard plan excludes Premium features", () => {
  const features = getPlanFeatures("Standard");

  assert.equal(features.enhancedHero, false);
  assert.equal(features.animations, false);
});

test("Professional plan includes Standard features", () => {
  const features = getPlanFeatures("Professional");

  assert.equal(features.founderDetails, true);
  assert.equal(features.statistics, true);
  assert.equal(features.googleMaps, true);
});

test("Professional plan includes portfolio gallery and reviews", () => {
  const features = getPlanFeatures("Professional");

  assert.equal(features.portfolio, true);
  assert.equal(features.gallery, true);
  assert.equal(features.reviews, true);
});

test("Professional plan excludes Premium features", () => {
  const features = getPlanFeatures("Professional");

  assert.equal(features.enhancedHero, false);
  assert.equal(features.animations, false);
});

test("Premium plan includes enhanced hero and animations", () => {
  const features = getPlanFeatures("Premium");

  assert.equal(features.enhancedHero, true);
  assert.equal(features.animations, true);
});

test("Premium plan enables all 15 features", () => {
  const features = getPlanFeatures("Premium");

  assert.equal(Object.keys(features).length, 15);

  for (const value of Object.values(features)) {
    assert.equal(value, true);
  }
});

test("All plans include common business features", () => {
  const plans = [
    "Basic",
    "Standard",
    "Professional",
    "Premium"
  ];

  for (const plan of plans) {
    const features = getPlanFeatures(plan);

    assert.equal(features.companyDetails, true);
    assert.equal(features.logo, true);
    assert.equal(features.tagline, true);
    assert.equal(features.aboutCompany, true);
    assert.equal(features.services, true);
    assert.equal(features.contactDetails, true);
    assert.equal(features.industryTheme, true);
  }
});

test("Reject unsupported pricing plan", () => {
  assert.throws(
    () => getPlanFeatures("Gold"),
    { message: "Invalid pricing plan" }
  );
});

test("Reject empty pricing plan", () => {
  assert.throws(
    () => getPlanFeatures(""),
    { message: "Invalid pricing plan" }
  );
});

test("Reject undefined pricing plan", () => {
  assert.throws(
    () => getPlanFeatures(undefined),
    { message: "Invalid pricing plan" }
  );
});

test("Reject null pricing plan", () => {
  assert.throws(
    () => getPlanFeatures(null),
    { message: "Invalid pricing plan" }
  );
});

test("Reject numeric pricing plan", () => {
  assert.throws(
    () => getPlanFeatures(999),
    { message: "Invalid pricing plan" }
  );
});

test("Reject incorrectly capitalized internal plan name", () => {
  assert.throws(
    () => getPlanFeatures("premium"),
    { message: "Invalid pricing plan" }
  );
});
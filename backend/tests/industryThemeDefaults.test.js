import test from "node:test";
import assert from "node:assert/strict";

import {
  IT_THEME_COLORS,
  normalizeIndustryTheme
} from "../config/industryThemeDefaults.js";

test("Convert only the previous seeded IT blue palette to grey", () => {
  const oldTheme = {
    industryName: "IT & Software",
    primaryColor: "#2563EB",
    secondaryColor: "#DBEAFE",
    accentColor: "#06B6D4",
    layout: "technology"
  };

  assert.deepEqual(normalizeIndustryTheme(oldTheme), {
    ...oldTheme,
    ...IT_THEME_COLORS
  });
});

test("Preserve an intentional custom IT theme", () => {
  const custom = {
    industryName: "IT & Software",
    primaryColor: "#41484F",
    secondaryColor: "#F4F4F2",
    accentColor: "#C8C2B8"
  };

  assert.equal(normalizeIndustryTheme(custom), custom);
});

test("Leave healthcare and other industry palettes unchanged", () => {
  const hospital = {
    industryName: "Healthcare",
    primaryColor: "#1976D2"
  };

  assert.equal(normalizeIndustryTheme(hospital), hospital);
});
import test from "node:test";
import assert from "node:assert/strict";

import industryThemes from "../data/industryThemes.js";
import themePresets from "../data/themePresets.js";
import { buildTheme } from "./theme.js";

const colorChannels = (hex) =>
  [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16));

test("Healthcare keeps its professional blue theme", () => {
  const theme = buildTheme("Healthcare");
  const [red, green, blue] = colorChannels(theme.primaryColor);

  assert.equal(theme.layout, "medical");
  assert.ok(blue > red * 1.35);
  assert.ok(blue > green * 1.05);
  assert.equal(industryThemes.Healthcare.primaryColor, "#1976D2");
});

test("IT defaults to dusty grey in the theme engine", () => {
  const theme = buildTheme("IT & Software");
  const [red, green, blue] = colorChannels(theme.primaryColor);

  assert.equal(theme.layout, "technology");
  assert.ok(Math.max(red, green, blue) - Math.min(red, green, blue) < 30);
  assert.equal(industryThemes["IT & Software"].primaryColor, "#5C6670");
});

test("All ready-made IT theme choices keep a grey primary colour", () => {
  for (const preset of themePresets["IT & Software"]) {
    const [red, green, blue] = colorChannels(preset.primaryColor);

    assert.ok(
      Math.max(red, green, blue) - Math.min(red, green, blue) < 35,
      `${preset.name} should have a neutral grey primary colour`
    );
  }
});

test("Real Estate and Restaurant retain their existing identities", () => {
  assert.equal(industryThemes["Real Estate"].primaryColor, "#166534");
  assert.equal(industryThemes.Restaurant.primaryColor, "#C2410C");
});
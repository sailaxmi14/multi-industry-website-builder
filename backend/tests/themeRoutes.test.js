import "./helpers/authVersion.js";
import test, { before, after } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";

import { randomBytes } from "node:crypto";

import themeRoutes from "../routes/themeRoutes.js";
import IndustryTheme from "../models/IndustryTheme.js";

const app = express();

app.use(express.json());
app.use("/api/themes", themeRoutes);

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

const themes = [
  {
    industryName: "Healthcare",
    primaryColor: "#1976D2",
    secondaryColor: "#FFFFFF",
    fontFamily: "Arial",
    layout: "medical"
  },
  {
    industryName: "IT & Software",
    primaryColor: "#172554",
    secondaryColor: "#06B6D4",
    fontFamily: "Arial",
    layout: "technology"
  },
  {
    industryName: "Real Estate",
    primaryColor: "#166534",
    secondaryColor: "#D4AF37",
    fontFamily: "Arial",
    layout: "property"
  },
  {
    industryName: "Restaurant",
    primaryColor: "#EA580C",
    secondaryColor: "#7F1D1D",
    fontFamily: "Arial",
    layout: "food"
  }
];

function mockQuery(result) {
  return {
    select() {
      return this;
    },

    sort() {
      return this;
    },

    async lean() {
      return result;
    }
  };
}

function mockThemeLookup(t) {
  return t.mock.method(
    IndustryTheme,
    "findOne",
    (filter) => {
      const theme = themes.find(
        (item) => item.industryName === filter.industryName
      );

      return mockQuery(theme || null);
    }
  );
}

function mockDatabaseError() {
  return {
    select() {
      return this;
    },

    sort() {
      return this;
    },

    async lean() {
      throw new Error("Database connection failed");
    }
  };
}

test("Retrieve all four industry themes", async (t) => {
  t.mock.method(
    IndustryTheme,
    "find",
    () => mockQuery(themes)
  );

  const response = await request(app)
    .get("/api/themes")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 4);

  assert.deepEqual(response.body.themes, themes);
});

test("Return empty array when no themes exist", async (t) => {
  t.mock.method(
    IndustryTheme,
    "find",
    () => mockQuery([])
  );

  const response = await request(app)
    .get("/api/themes")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 0);

  assert.deepEqual(response.body.themes, []);
});

const industryTests = [
  {
    industry: "hospital",
    expectedTheme: themes[0]
  },
  {
    industry: "it",
    expectedTheme: themes[1]
  },
  {
    industry: "real-estate",
    expectedTheme: themes[2]
  },
  {
    industry: "restaurant",
    expectedTheme: themes[3]
  }
];

for (const item of industryTests) {
  test(`Retrieve ${item.industry} theme`, async (t) => {
    const lookup = mockThemeLookup(t);

    const response = await request(app)
      .get(`/api/themes/${item.industry}`)
      .set("Authorization", `Bearer ${token}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);

    assert.deepEqual(
      response.body.theme,
      item.expectedTheme
    );

    assert.equal(lookup.mock.callCount(), 1);

    assert.deepEqual(
      lookup.mock.calls[0].arguments[0],
      {
        industryName: item.expectedTheme.industryName
      }
    );
  });
}

test("Normalize the previous stored IT default to the grey palette", async (t) => {
  const oldDefault = {
    ...themes[1],
    primaryColor: "#2563EB",
    secondaryColor: "#DBEAFE",
    accentColor: "#06B6D4"
  };
  t.mock.method(IndustryTheme, "findOne", () => mockQuery(oldDefault));

  const response = await request(app)
    .get("/api/themes/it")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.theme.primaryColor, "#5C6670");
  assert.equal(response.body.theme.secondaryColor, "#F1F3F5");
  assert.equal(response.body.theme.accentColor, "#AAB2BA");
});

test("Accept uppercase industry name", async (t) => {
  mockThemeLookup(t);

  const response = await request(app)
    .get("/api/themes/HOSPITAL")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);

  assert.equal(
    response.body.theme.industryName,
    "Healthcare"
  );
});

test("Accept mixed-case industry name", async (t) => {
  mockThemeLookup(t);

  const response = await request(app)
    .get("/api/themes/ReStAuRaNt")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);

  assert.equal(
    response.body.theme.industryName,
    "Restaurant"
  );
});

test("Reject unsupported industry", async (t) => {
  const lookup = mockThemeLookup(t);

  const response = await request(app)
    .get("/api/themes/education")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Invalid industry");
  assert.equal(lookup.mock.callCount(), 0);
});

test("Reject numeric industry", async (t) => {
  const lookup = mockThemeLookup(t);

  const response = await request(app)
    .get("/api/themes/123")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(lookup.mock.callCount(), 0);
});

test("Return 404 when industry theme is missing", async (t) => {
  t.mock.method(
    IndustryTheme,
    "findOne",
    () => mockQuery(null)
  );

  const response = await request(app)
    .get("/api/themes/hospital")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Industry theme not found"
  );
});

test("Reject all themes request without authentication", async (t) => {
  const lookup = t.mock.method(
    IndustryTheme,
    "find",
    () => mockQuery(themes)
  );

  const response = await request(app)
    .get("/api/themes");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(lookup.mock.callCount(), 0);
});

test("Reject individual theme without authentication", async (t) => {
  const lookup = mockThemeLookup(t);

  const response = await request(app)
    .get("/api/themes/hospital");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(lookup.mock.callCount(), 0);
});

test("Reject invalid authentication token", async (t) => {
  const lookup = mockThemeLookup(t);

  const response = await request(app)
    .get("/api/themes/hospital")
    .set("Authorization", "Bearer invalid-token");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(lookup.mock.callCount(), 0);
});

test("Handle database failure when retrieving all themes", async (t) => {
  t.mock.method(
    IndustryTheme,
    "find",
    () => mockDatabaseError()
  );

  const response = await request(app)
    .get("/api/themes")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Failed to fetch industry themes"
  );

  assert.equal(response.body.error, undefined);
});

test("Handle database failure for individual theme", async (t) => {
  t.mock.method(
    IndustryTheme,
    "findOne",
    () => mockDatabaseError()
  );

  const response = await request(app)
    .get("/api/themes/hospital")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Failed to fetch industry theme"
  );

  assert.equal(response.body.error, undefined);
});
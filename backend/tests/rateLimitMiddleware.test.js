import "./helpers/authVersion.js";
import test, { before, after } from "node:test";
import assert from "node:assert/strict";

import request from "supertest";
import bcrypt from "bcryptjs";

import { randomBytes } from "node:crypto";

import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const environmentKeys = [
  "JWT_SECRET",
  "JWT_EXPIRES_IN",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET"
];

const originalEnvironment = {};

for (const key of environmentKeys) {
  originalEnvironment[key] = process.env[key];
}

process.env.JWT_SECRET = randomBytes(32).toString("hex");
process.env.JWT_EXPIRES_IN = "1h";
process.env.CLOUDINARY_CLOUD_NAME = "test-cloud";
process.env.CLOUDINARY_API_KEY = "123456789";
process.env.CLOUDINARY_API_SECRET = "test-secret";

const { default: app } = await import("../app.js");

let passwordHash;

before(async () => {
  passwordHash = await bcrypt.hash("Test1234", 4);
});

after(() => {
  for (const key of environmentKeys) {
    if (originalEnvironment[key] === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = originalEnvironment[key];
    }
  }
});

test("Limit registration after 10 requests", async (t) => {
  const findUser = t.mock.method(
    User,
    "findOne",
    () => ({
      select: async () => ({
        _id: "111111111111111111111111"
      })
    })
  );

  const registration = {
    name: "Test User",
    email: "test@example.com",
    password: "Test1234"
  };

  for (let i = 1; i <= 10; i++) {
    const response = await request(app)
      .post("/api/auth/register")
      .send(registration);

    assert.equal(response.status, 409);
  }

  const blocked = await request(app)
    .post("/api/auth/register")
    .send(registration);

  assert.equal(blocked.status, 429);
  assert.equal(blocked.body.success, false);

  assert.equal(
    blocked.body.message,
    "Too many registration attempts. Please try again later."
  );

  assert.ok(blocked.headers["retry-after"]);
  assert.equal(findUser.mock.callCount(), 10);
});

test("Exclude successful logins and limit failed attempts", async (t) => {
  const findUser = t.mock.method(
    User,
    "findOne",
    () => ({
      select: async () => ({
        _id: "111111111111111111111111",
        name: "Test User",
        email: "test@example.com",
        password: passwordHash
      })
    })
  );

  for (let i = 1; i <= 3; i++) {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "Test1234"
      });

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
  }

  for (let i = 1; i <= 15; i++) {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "WrongPassword"
      });

    assert.equal(response.status, 401);
  }

  const blocked = await request(app)
    .post("/api/auth/login")
    .send({
      email: "test@example.com",
      password: "WrongPassword"
    });

  assert.equal(blocked.status, 429);
  assert.equal(blocked.body.success, false);

  assert.equal(
    blocked.body.message,
    "Too many failed login attempts. Please try again later."
  );

  assert.ok(blocked.headers["retry-after"]);
  assert.equal(findUser.mock.callCount(), 18);
});

test("Limit upload requests after 30 attempts", async () => {
  for (let i = 1; i <= 30; i++) {
    const response = await request(app)
      .post("/api/upload");

    assert.equal(response.status, 401);
  }

  const blocked = await request(app)
    .post("/api/upload");

  assert.equal(blocked.status, 429);
  assert.equal(blocked.body.success, false);

  assert.equal(
    blocked.body.message,
    "Too many image upload requests. Please try again later."
  );

  assert.ok(blocked.headers["retry-after"]);
});

test("Limit checkout requests after 10 attempts", async () => {
  for (let i = 1; i <= 10; i++) {
    const response = await request(app)
      .post("/api/orders/checkout")
      .send({});

    assert.equal(response.status, 401);
  }

  const blocked = await request(app)
    .post("/api/orders/checkout")
    .send({});

  assert.equal(blocked.status, 429);
  assert.equal(blocked.body.success, false);

  assert.equal(
    blocked.body.message,
    "Too many checkout attempts. Please try again later."
  );

  assert.ok(blocked.headers["retry-after"]);
});

test("Stripe payments share the limit of the checkout", async () => {
  // The test above used all 10 attempts
  const response = await request(app)
    .post("/api/orders/stripe/session")
    .send({});

  assert.equal(response.status, 429);
});

test("Limit payment confirmations after 30 requests", async () => {
  const confirm = () =>
    request(app)
      .post("/api/orders/stripe/confirm")
      .send({});

  for (let i = 1; i <= 30; i++) {
    assert.equal((await confirm()).status, 401);
  }

  assert.equal((await confirm()).status, 429);
});

test("Limit wrong current passwords", async (t) => {
  t.mock.method(User, "findById", () => ({
    select: async () => ({ password: passwordHash })
  }));

  const changePassword = () =>
    request(app)
      .put("/api/auth/password")
      .set(
        "Authorization",
        `Bearer ${generateToken("111111111111111111111111")}`
      )
      .send({ currentPassword: "WrongPassword", newPassword: "NewPass123" });

  for (let i = 1; i <= 10; i++) {
    assert.equal((await changePassword()).status, 400);
  }

  assert.equal((await changePassword()).status, 429);
});

test("Health endpoint remains accessible", async () => {
  const response = await request(app)
    .get("/api/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.message,
    "Backend is running successfully"
  );
});

test("Root endpoint remains accessible", async () => {
  const response = await request(app)
    .get("/");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.message,
    "Welcome to Multi-Industry Website Builder API"
  );
});

test("Pricing endpoint remains independent of login limit", async () => {
  const response = await request(app)
    .get("/api/pricing");

  assert.equal(response.status, 401);

  assert.equal(
    response.body.message,
    "Authentication required"
  );
});

test("Website endpoint remains independent of checkout limit", async () => {
  const response = await request(app)
    .get("/api/website");

  assert.equal(response.status, 401);

  assert.equal(
    response.body.message,
    "Authentication required"
  );
});

test("Theme endpoint remains independent of upload limit", async () => {
  const response = await request(app)
    .get("/api/themes");

  assert.equal(response.status, 401);

  assert.equal(
    response.body.message,
    "Authentication required"
  );
});

test("Public website route remains accessible without JWT", async () => {
  const response = await request(app)
    .get("/api/public/site/invalid@slug");

  assert.equal(response.status, 400);

  assert.equal(
    response.body.message,
    "Invalid website slug"
  );
});
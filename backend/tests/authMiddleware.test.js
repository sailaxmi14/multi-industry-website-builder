import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";
import { randomBytes } from "node:crypto";

import generateToken from "../utils/generateToken.js";
import User from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";

process.env.JWT_SECRET = randomBytes(32).toString("hex");
process.env.JWT_EXPIRES_IN = "1d";

const app = express();

app.use(express.json());

app.get("/protected", protect, (req, res) => {
  res.status(200).json({
    success: true,
    userId: req.user.userId
  });
});

const userId = "507f1f77bcf86cd799439011";
let activeVersion = 0;
let lookupFails = false;

beforeEach((context) => {
  activeVersion = 0;
  lookupFails = false;
  context.mock.method(User, "exists", async (filter) => {
    if (lookupFails) throw new Error("Database unavailable");
    const version = filter.$or.find((match) => Number.isSafeInteger(match.tokenVersion))?.tokenVersion ?? 0;
    return version === activeVersion ? { _id: filter._id } : null;
  });
});

test("Generate a valid JWT token", () => {
  const token = generateToken(userId);

  assert.equal(typeof token, "string");

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET,
    { algorithms: ["HS256"] }
  );

  assert.equal(decoded.userId, userId);
  assert.equal(decoded.tokenVersion, 0);
  assert.ok(decoded.exp > decoded.iat);
});

test("Allow access with valid token", async () => {
  const token = generateToken(userId);

  const response = await request(app)
    .get("/protected")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.userId, userId);
});

test("Reject request without token", async () => {
  const response = await request(app)
    .get("/protected");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("Reject invalid token", async () => {
  const response = await request(app)
    .get("/protected")
    .set("Authorization", "Bearer invalid-token");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("Reject expired token", async () => {
  const token = jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: "-1s" }
  );

  const response = await request(app)
    .get("/protected")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 401);
  assert.equal(response.body.message, "Token expired");
});

test("Reject token signed with different secret", async () => {
  const differentSecret = randomBytes(32).toString("hex");

  const token = jwt.sign(
    { userId },
    differentSecret,
    { expiresIn: "1d" }
  );

  const response = await request(app)
    .get("/protected")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 401);
});

test("Invalidate existing sessions after the account token version changes", async () => {
  activeVersion = 1;
  const oldToken = generateToken(userId, 0);

  const response = await request(app)
    .get("/protected")
    .set("Authorization", `Bearer ${oldToken}`);

  assert.equal(response.status, 401);
  assert.equal(response.body.message, "Session expired. Please log in again.");
});

test("Return a service error when the account-version lookup fails", async () => {
  lookupFails = true;
  const token = generateToken(userId, 0);

  const response = await request(app)
    .get("/protected")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 503);
  assert.equal(response.body.message, "Authentication service unavailable");
});
test("Reject incorrect authorization format", async () => {
  const token = generateToken(userId);

  const response = await request(app)
    .get("/protected")
    .set("Authorization", token);

  assert.equal(response.status, 401);
});

async function withoutEnv(name, run) {
  const original = process.env[name];
  try {
    delete process.env[name];
    await run();
  } finally {
    if (original === undefined) {
      delete process.env[name];
    } else {
      process.env[name] = original;
    }
  }
}

test("Reject whitespace-only Bearer token", async () => {
  const req = { headers: { authorization: "Bearer    " } };
  const res = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
    }
  };
  let nextCalled = false;

  await protect(req, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 401);
  assert.equal(res.body.success, false);
  assert.equal(res.body.message, "Token is missing");
  assert.equal(nextCalled, false);
  assert.equal(req.user, undefined);
});

test("Return 500 when JWT configuration is missing", { concurrency: false }, async () => {
  await withoutEnv("JWT_SECRET", async () => {
    const response = await request(app)
      .get("/protected")
      .set("Authorization", "Bearer test-token");

    assert.equal(response.status, 500);
    assert.equal(response.body.success, false);
    assert.equal(response.body.message, "Authentication configuration error");
    assert.equal(response.body.userId, undefined);
  });
});

async function assertRejectedUserId(invalidId) {
  const token = jwt.sign({ userId: invalidId }, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "5m"
  });
  const decoded = jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ["HS256"]
  });
  assert.equal(decoded.userId, invalidId);

  const response = await request(app)
    .get("/protected")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Invalid token");
  assert.equal(response.body.userId, undefined);
}

test("Reject a verified token with a numeric user ID", async () => {
  await assertRejectedUserId(12345);
});

test("Reject a verified token with an empty user ID", async () => {
  await assertRejectedUserId("");
});

test("Reject token generation without JWT_SECRET", { concurrency: false }, async () => {
  await withoutEnv("JWT_SECRET", () => {
    assert.throws(() => generateToken(userId), {
      name: "Error",
      message: "JWT_SECRET is missing"
    });
  });
});

test("Reject token generation without a user ID", () => {
  assert.throws(() => generateToken(), {
    name: "Error",
    message: "User ID is required"
  });
});

test("Default JWT lifetime to one day", { concurrency: false }, async () => {
  await withoutEnv("JWT_EXPIRES_IN", () => {
    const decoded = jwt.verify(generateToken(userId), process.env.JWT_SECRET, {
      algorithms: ["HS256"]
    });
    assert.equal(decoded.userId, userId);
    assert.equal(decoded.tokenVersion, 0);
    assert.equal(decoded.exp - decoded.iat, 86400);
  });
});

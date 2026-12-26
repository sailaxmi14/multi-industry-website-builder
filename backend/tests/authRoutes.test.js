import "./helpers/authVersion.js";
import test, { before, after } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { randomBytes } from "node:crypto";

import authRoutes from "../routes/authRoutes.js";
import User from "../models/User.js";

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);

const originalSecret = process.env.JWT_SECRET;
const originalExpiry = process.env.JWT_EXPIRES_IN;

const testSecret = randomBytes(32).toString("hex");

const userId = "6b295db964e3a28cfb835f5b";

const validUser = {
  name: "Test User",
  email: "testuser@example.com",
  password: "Test1234"
};

let passwordHash;
let validToken;

before(async () => {
  process.env.JWT_SECRET = testSecret;
  process.env.JWT_EXPIRES_IN = "1h";

  passwordHash = await bcrypt.hash(validUser.password, 10);

  validToken = jwt.sign(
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

  if (originalExpiry === undefined) {
    delete process.env.JWT_EXPIRES_IN;
  } else {
    process.env.JWT_EXPIRES_IN = originalExpiry;
  }
});

function mockFindUser(t, user) {
  return t.mock.method(User, "findOne", () => ({
    select: async () => user
  }));
}

function mockCreateUser(t) {
  return t.mock.method(User, "create", async (data) => ({
    _id: userId,
    ...data
  }));
}

function mockDatabaseFailure(t) {
  return t.mock.method(User, "findOne", () => ({
    select: async () => {
      throw new Error("Database connection failed");
    }
  }));
}

function getExistingUser() {
  return {
    _id: userId,
    name: validUser.name,
    email: validUser.email,
    password: passwordHash
  };
}

test("Register a valid user successfully", async (t) => {
  mockFindUser(t, null);

  const createUser = mockCreateUser(t);

  const response = await request(app)
    .post("/api/auth/register")
    .send(validUser);

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.message,
    "Registration successful"
  );

  assert.equal(response.body.user.id, userId);
  assert.equal(response.body.user.name, validUser.name);
  assert.equal(response.body.user.email, validUser.email);
  assert.equal(response.body.user.password, undefined);

  assert.equal(createUser.mock.callCount(), 1);
});

test("Store hashed password instead of plain password", async (t) => {
  mockFindUser(t, null);

  const createUser = mockCreateUser(t);

  const response = await request(app)
    .post("/api/auth/register")
    .send(validUser);

  assert.equal(response.status, 201);

  const savedUser = createUser.mock.calls[0].arguments[0];

  assert.notEqual(savedUser.password, validUser.password);

  const passwordMatches = await bcrypt.compare(
    validUser.password,
    savedUser.password
  );

  assert.equal(passwordMatches, true);
  assert.equal(bcrypt.getRounds(savedUser.password), 12);
});

test("Normalize registration email and name", async (t) => {
  const findUser = mockFindUser(t, null);

  const createUser = mockCreateUser(t);

  const response = await request(app)
    .post("/api/auth/register")
    .send({
      ...validUser,
      name: "   Test User   ",
      email: "  TESTUSER@EXAMPLE.COM  "
    });

  assert.equal(response.status, 201);

  assert.equal(
    response.body.user.email,
    "testuser@example.com"
  );

  assert.equal(response.body.user.name, "Test User");

  assert.deepEqual(
    findUser.mock.calls[0].arguments[0],
    { email: "testuser@example.com" }
  );

  const savedUser = createUser.mock.calls[0].arguments[0];

  assert.equal(savedUser.email, "testuser@example.com");
  assert.equal(savedUser.name, "Test User");
});

test("Reject existing registered email", async (t) => {
  mockFindUser(t, { _id: userId });

  const createUser = mockCreateUser(t);

  const response = await request(app)
    .post("/api/auth/register")
    .send(validUser);

  assert.equal(response.status, 409);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Email already registered"
  );

  assert.equal(createUser.mock.callCount(), 0);
});

test("Handle duplicate email database error", async (t) => {
  mockFindUser(t, null);

  t.mock.method(User, "create", async () => {
    const error = new Error("Duplicate email");
    error.code = 11000;
    throw error;
  });

  const response = await request(app)
    .post("/api/auth/register")
    .send(validUser);

  assert.equal(response.status, 409);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Email already registered"
  );
});

const invalidRegistrations = [
  {
    title: "Reject empty registration name",
    field: "name",
    value: ""
  },
  {
    title: "Reject one-character registration name",
    field: "name",
    value: "A"
  },
  {
    title: "Reject registration name exceeding 100 characters",
    field: "name",
    value: "A".repeat(101)
  },
  {
    title: "Reject invalid registration email",
    field: "email",
    value: "invalid-email"
  },
  {
    title: "Reject seven-character password",
    field: "password",
    value: "Test123"
  },
  {
    title: "Reject password exceeding 72 bytes",
    field: "password",
    value: "A".repeat(73)
  },
  {
    title: "Reject multibyte password exceeding 72 bytes",
    field: "password",
    value: "😀".repeat(19)
  }
];

for (const item of invalidRegistrations) {
  test(item.title, async (t) => {
    const findUser = mockFindUser(t, null);
    const createUser = mockCreateUser(t);

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        ...validUser,
        [item.field]: item.value
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);

    assert.equal(
      response.body.message,
      "Validation failed"
    );

    assert.ok(Array.isArray(response.body.errors));

    assert.ok(
      response.body.errors.some(
        (error) => error.field === item.field
      )
    );

    assert.equal(findUser.mock.callCount(), 0);
    assert.equal(createUser.mock.callCount(), 0);
  });
}

test("Reject empty registration request", async (t) => {
  const findUser = mockFindUser(t, null);

  const response = await request(app)
    .post("/api/auth/register")
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.errors.length, 3);

  assert.equal(findUser.mock.callCount(), 0);
});

test("Handle registration database failure", async (t) => {
  mockDatabaseFailure(t);

  const response = await request(app)
    .post("/api/auth/register")
    .send(validUser);

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Internal server error"
  );

  assert.equal(response.body.error, undefined);
});

test("Login with valid credentials", async (t) => {
  mockFindUser(t, getExistingUser());

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: validUser.email,
      password: validUser.password
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.message, "Login successful");

  assert.equal(response.body.user.id, userId);
  assert.equal(response.body.user.name, validUser.name);
  assert.equal(response.body.user.email, validUser.email);

  assert.equal(typeof response.body.token, "string");
  assert.ok(response.body.token.length > 0);
});

test("Generate valid JWT after successful login", async (t) => {
  mockFindUser(t, getExistingUser());

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: validUser.email,
      password: validUser.password
    });

  assert.equal(response.status, 200);

  const decoded = jwt.verify(
    response.body.token,
    testSecret,
    { algorithms: ["HS256"] }
  );

  assert.equal(decoded.userId, userId);
  assert.equal(decoded.exp - decoded.iat, 3600);
  assert.equal(decoded.password, undefined);
});

test("Exclude password from login response", async (t) => {
  mockFindUser(t, getExistingUser());

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: validUser.email,
      password: validUser.password
    });

  assert.equal(response.status, 200);

  assert.equal(response.body.user.password, undefined);
  assert.equal(response.body.user.passwordHash, undefined);

  assert.equal(
    JSON.stringify(response.body).includes(passwordHash),
    false
  );
});

test("Normalize login email", async (t) => {
  const findUser = mockFindUser(t, getExistingUser());

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: "  TESTUSER@EXAMPLE.COM  ",
      password: validUser.password
    });

  assert.equal(response.status, 200);

  assert.deepEqual(
    findUser.mock.calls[0].arguments[0],
    { email: "testuser@example.com" }
  );
});

test("Reject unregistered email", async (t) => {
  mockFindUser(t, null);

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: "unknown@example.com",
      password: validUser.password
    });

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Invalid email or password"
  );

  assert.equal(response.body.token, undefined);
});

test("Reject incorrect login password", async (t) => {
  mockFindUser(t, getExistingUser());

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: validUser.email,
      password: "WrongPassword123"
    });

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Invalid email or password"
  );

  assert.equal(response.body.token, undefined);
});

test("Reject invalid login email", async (t) => {
  const findUser = mockFindUser(t, null);

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: "invalid-email",
      password: validUser.password
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.errors[0].field, "email");

  assert.equal(findUser.mock.callCount(), 0);
});

test("Reject empty login password", async (t) => {
  const findUser = mockFindUser(t, null);

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: validUser.email,
      password: ""
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.errors[0].field, "password");

  assert.equal(findUser.mock.callCount(), 0);
});

test("Reject empty login request", async (t) => {
  const findUser = mockFindUser(t, null);

  const response = await request(app)
    .post("/api/auth/login")
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.errors.length, 2);

  assert.equal(findUser.mock.callCount(), 0);
});

test("Handle login database failure", async (t) => {
  mockDatabaseFailure(t);

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: validUser.email,
      password: validUser.password
    });

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Internal server error"
  );

  assert.equal(response.body.error, undefined);
  assert.equal(response.body.token, undefined);
});

test("Access authenticated user endpoint", async () => {
  const response = await request(app)
    .get("/api/auth/me")
    .set("Authorization", `Bearer ${validToken}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.userId, userId);

  assert.equal(
    response.body.message,
    "Authenticated user"
  );
});

test("Reject authenticated user request without token", async () => {
  const response = await request(app)
    .get("/api/auth/me");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Authentication required"
  );
});

test("Reject authenticated user request with invalid token", async () => {
  const response = await request(app)
    .get("/api/auth/me")
    .set("Authorization", "Bearer invalid-token");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("Use login token to access protected endpoint", async (t) => {
  mockFindUser(t, getExistingUser());

  const loginResponse = await request(app)
    .post("/api/auth/login")
    .send({
      email: validUser.email,
      password: validUser.password
    });

  assert.equal(loginResponse.status, 200);

  const response = await request(app)
    .get("/api/auth/me")
    .set(
      "Authorization",
      `Bearer ${loginResponse.body.token}`
    );

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.userId, userId);
});
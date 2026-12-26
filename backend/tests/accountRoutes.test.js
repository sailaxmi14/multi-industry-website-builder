import "./helpers/authVersion.js";
import test, { before } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import bcrypt from "bcryptjs";

import { bearer, query, userId } from "./helpers/login.js";

import authRoutes from "../routes/authRoutes.js";
import User from "../models/User.js";

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);

const currentPassword = "Test1234";

let passwordHash;

before(async () => {
  passwordHash = await bcrypt.hash(currentPassword, 4);
});

// The user document that the controllers find, with a fake save()
function mockUser(t, changes) {
  const user = {
    _id: userId,
    name: "Test User",
    email: "test@example.com",
    password: passwordHash,
    createdAt: "2026-12-01T00:00:00.000Z",
    save: t.mock.fn(async () => {}),
    ...changes
  };

  return {
    user,
    find: t.mock.method(User, "findById", () => query(user))
  };
}

const send = (method, path, body) =>
  request(app)
    [method](`/api/auth/${path}`)
    .set("Authorization", bearer())
    .send(body);

test("Show the profile without the password", async (t) => {
  const { find } = mockUser(t);

  const response = await send("get", "profile");

  assert.equal(response.status, 200);
  assert.equal(find.mock.calls[0].arguments[0], userId);

  assert.deepEqual(response.body.user, {
    id: userId,
    name: "Test User",
    email: "test@example.com",
    createdAt: "2026-12-01T00:00:00.000Z"
  });
});

test("Change the name", async (t) => {
  const { user } = mockUser(t);

  const response = await send("patch", "profile", { name: "  New Name " });

  assert.equal(response.status, 200);
  assert.equal(response.body.user.name, "New Name");
  assert.equal(user.save.mock.callCount(), 1);
});

for (const body of [
  { name: "A" },
  { name: { $set: "x" } },
  { name: "New Name", email: "other@example.com" },
  {}
]) {
  test(`Reject the profile ${JSON.stringify(body)}`, async (t) => {
    const { find } = mockUser(t);

    const response = await send("patch", "profile", body);

    assert.equal(response.status, 400);
    assert.equal(find.mock.callCount(), 0);
  });
}

test("Change the password", async (t) => {
  const { user } = mockUser(t);

  const response = await send("put", "password", {
    currentPassword,
    newPassword: "NewPass123"
  });

  assert.equal(response.status, 200);
  assert.equal(user.tokenVersion, 1);
  assert.equal(typeof response.body.token, "string");
  assert.equal(user.save.mock.callCount(), 1);
  assert.notEqual(user.password, "NewPass123");
  assert.equal(await bcrypt.compare("NewPass123", user.password), true);
});

// 401 would log the user out in the browser
test("A wrong current password is a 400 and changes nothing", async (t) => {
  const { user } = mockUser(t);

  const response = await send("put", "password", {
    currentPassword: "WrongPassword",
    newPassword: "NewPass123"
  });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Your current password is not correct");
  assert.equal(user.save.mock.callCount(), 0);
  assert.equal(user.password, passwordHash);
});

for (const [name, body] of [
  ["the same password", { currentPassword, newPassword: currentPassword }],
  ["a short password", { currentPassword, newPassword: "short" }],
  ["a missing current password", { newPassword: "NewPass123" }],
  ["a query object", { currentPassword: { $ne: "" }, newPassword: "NewPass123" }]
]) {
  test(`Reject ${name}`, async (t) => {
    const { find } = mockUser(t);

    const response = await send("put", "password", body);

    assert.equal(response.status, 400);
    assert.equal(response.body.message, "Validation failed");
    assert.equal(find.mock.callCount(), 0);
  });
}

const accountRequests = [
  ["get", "profile"],
  ["patch", "profile", { name: "New Name" }],
  ["put", "password", { currentPassword, newPassword: "NewPass123" }]
];

for (const [method, path, body] of accountRequests) {
  test(`${method.toUpperCase()} ${path} needs a login`, async (t) => {
    const { find } = mockUser(t);

    const response = await request(app)[method](`/api/auth/${path}`).send(body);

    assert.equal(response.status, 401);
    assert.equal(find.mock.callCount(), 0);
  });

  test(`${method.toUpperCase()} ${path} after the account is gone`, async (t) => {
    t.mock.method(User, "findById", () => query(null));

    const response = await send(method, path, body);

    assert.equal(response.status, 404);
  });

  test(`${method.toUpperCase()} ${path} hides a database failure`, async (t) => {
    t.mock.method(console, "error", () => {});
    t.mock.method(User, "findById", () => {
      throw new Error("Database failed");
    });

    const response = await send(method, path, body);

    assert.equal(response.status, 500);
    assert.equal(response.body.message, "Internal server error");
  });
}

import test from "node:test";
import assert from "node:assert/strict";

import {
  registerSchema,
  loginSchema
} from "../validators/authValidator.js";

test("Valid registration details", () => {
  const result = registerSchema.safeParse({
    name: "Sai",
    email: "sai@example.com",
    password: "SamplePassword@2026"
  });

  assert.equal(result.success, true);
});

test("Reject invalid email", () => {
  const result = registerSchema.safeParse({
    name: "Sai",
    email: "invalidemail",
    password: "SamplePassword@2026"
  });

  assert.equal(result.success, false);
});

test("Reject empty name", () => {
  const result = registerSchema.safeParse({
    name: "",
    email: "sai@example.com",
    password: "SamplePassword@2026"
  });

  assert.equal(result.success, false);
});

test("Reject short password", () => {
  const result = registerSchema.safeParse({
    name: "Sai",
    email: "sai@example.com",
    password: "123"
  });

  assert.equal(result.success, false);
});

test("Valid login details", () => {
  const result = loginSchema.safeParse({
    email: "sai@example.com",
    password: "SamplePassword@2026"
  });

  assert.equal(result.success, true);
});

test("Reject empty login password", () => {
  const result = loginSchema.safeParse({
    email: "sai@example.com",
    password: ""
  });

  assert.equal(result.success, false);
});
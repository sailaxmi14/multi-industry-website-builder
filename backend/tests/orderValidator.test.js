import test from "node:test";
import assert from "node:assert/strict";

import { checkoutSchema } from "../validators/orderValidator.js";

const validCheckout = {
  businessProfileId: "6b296a7e2b5e36c3da1f1537",
  planName: "Professional"
};

const plans = [
  "Basic",
  "Standard",
  "Professional",
  "Premium"
];

for (const planName of plans) {
  test(`Accept valid ${planName} checkout`, () => {
    const result = checkoutSchema.safeParse({
      ...validCheckout,
      planName
    });

    assert.equal(result.success, true);
    assert.equal(result.data.planName, planName);
  });
}

test("Trim spaces around business profile ID", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    businessProfileId: "  6b296a7e2b5e36c3da1f1537  "
  });

  assert.equal(result.success, true);
  assert.equal(
    result.data.businessProfileId,
    validCheckout.businessProfileId
  );
});

test("Reject missing business profile ID", () => {
  const result = checkoutSchema.safeParse({
    planName: "Basic"
  });

  assert.equal(result.success, false);
});

test("Reject empty business profile ID", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    businessProfileId: ""
  });

  assert.equal(result.success, false);
});

test("Reject short business profile ID", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    businessProfileId: "12345"
  });

  assert.equal(result.success, false);
});

test("Reject oversized business profile ID", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    businessProfileId: "a".repeat(25)
  });

  assert.equal(result.success, false);
});

test("Reject non-hexadecimal business profile ID", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    businessProfileId: "z".repeat(24)
  });

  assert.equal(result.success, false);
});

test("Reject numeric business profile ID", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    businessProfileId: 123456
  });

  assert.equal(result.success, false);
});

test("Reject missing pricing plan", () => {
  const result = checkoutSchema.safeParse({
    businessProfileId: validCheckout.businessProfileId
  });

  assert.equal(result.success, false);
});

test("Reject unsupported pricing plan", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    planName: "Gold"
  });

  assert.equal(result.success, false);
});

test("Reject empty pricing plan", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    planName: ""
  });

  assert.equal(result.success, false);
});

test("Reject lowercase pricing plan", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    planName: "premium"
  });

  assert.equal(result.success, false);
});

test("Reject numeric pricing plan", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    planName: 999
  });

  assert.equal(result.success, false);
});

const protectedFields = {
  amount: 1,
  price: 1,
  isPaid: true,
  isPublished: true,
  paymentStatus: "Success",
  transactionId: "FAKE-123",
  userId: "6b296a7e2b5e36c3da1f1538",
  slug: "unauthorized-website"
};

for (const [field, value] of Object.entries(protectedFields)) {
  test(`Reject unauthorized ${field} field`, () => {
    const result = checkoutSchema.safeParse({
      ...validCheckout,
      [field]: value
    });

    assert.equal(result.success, false);

    assert.ok(
      result.error.issues.some(
        (issue) =>
          issue.code === "unrecognized_keys" &&
          issue.keys.includes(field)
      )
    );
  });
}

for (const mockOutcome of ["success", "pending", "failed"]) {
  test(`Accept simulated ${mockOutcome} checkout outcome`, () => {
    const result = checkoutSchema.safeParse({
      ...validCheckout,
      mockOutcome
    });

    assert.equal(result.success, true);
    assert.equal(result.data.mockOutcome, mockOutcome);
  });
}

test("Reject unsupported simulated checkout outcome", () => {
  const result = checkoutSchema.safeParse({
    ...validCheckout,
    mockOutcome: "refunded"
  });

  assert.equal(result.success, false);
});

test("Reject empty checkout request", () => {
  const result = checkoutSchema.safeParse({});

  assert.equal(result.success, false);
});
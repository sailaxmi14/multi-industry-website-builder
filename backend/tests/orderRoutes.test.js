import "./helpers/authVersion.js";
import test, { before, after } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import { randomBytes } from "node:crypto";

import orderRoutes from "../routes/orderRoutes.js";
import BusinessProfile from "../models/BusinessProfile.js";
import OrderPayment from "../models/OrderPayment.js";
import Template from "../models/Template.js";

const app = express();

app.use(express.json());
app.use("/api/orders", orderRoutes);

const originalSecret = process.env.JWT_SECRET;
const originalClientUrl = process.env.CLIENT_URL;

const testSecret = randomBytes(32).toString("hex");

const userId = "111111111111111111111111";
const otherUserId = "222222222222222222222222";
const websiteId = "333333333333333333333333";
const templateId = "444444444444444444444444";

let token;
let otherUserToken;

const validCheckout = {
  businessProfileId: websiteId,
  planName: "Professional"
};

before(() => {
  process.env.JWT_SECRET = testSecret;
  process.env.CLIENT_URL = "http://localhost:5173";

  token = jwt.sign(
    { userId },
    testSecret,
    {
      algorithm: "HS256",
      expiresIn: "1h"
    }
  );

  otherUserToken = jwt.sign(
    { userId: otherUserId },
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

  if (originalClientUrl === undefined) {
    delete process.env.CLIENT_URL;
  } else {
    process.env.CLIENT_URL = originalClientUrl;
  }
});

function checkoutRequest(authToken = token) {
  return request(app)
    .post("/api/orders/checkout")
    .set("Authorization", `Bearer ${authToken}`);
}

function createMockWebsite() {
  return {
    _id: websiteId,
    userId,
    companyName: "Apex Hospital",
    isPaid: false,
    isPublished: false
  };
}

function setupCheckoutMocks(t, options = {}) {
  const session = {
    id: "mock-transaction-session"
  };

  const savedOrders = [];

  const website = createMockWebsite();

  Object.assign(website, options.website || {});

  const originalWebsite = { ...website };

  let saveAttempts = 0;

  const saveWebsite = t.mock.fn(async function (settings) {
    saveAttempts++;

    if (
      options.slugFailures &&
      saveAttempts <= options.slugFailures
    ) {
      const error = new Error("Duplicate slug");

      error.code = 11000;

      if (options.useKeyValue) {
        error.keyValue = {
          slug: website.slug
        };
      } else {
        error.keyPattern = {
          slug: 1
        };
      }

      throw error;
    }

    if (options.websiteError) {
      throw options.websiteError;
    }

    return website;
  });

  website.save = saveWebsite;

  const transaction = t.mock.method(
    mongoose.connection,
    "transaction",
    async (callback) => {
      if (options.transactionError) {
        throw new Error("Transaction failed");
      }

      for (const key of Object.keys(website)) {
        if (key !== "save") {
          delete website[key];
        }
      }

      Object.assign(website, originalWebsite);

      return callback(session);
    }
  );

  const sessionLookup = t.mock.fn(async () => {
    if (options.lookupError) {
      throw new Error("Database lookup failed");
    }

    return website;
  });

  const findOne = t.mock.method(
    BusinessProfile,
    "findOne",
    (filter) => {
      const matchesOwner =
        filter._id === websiteId &&
        filter.userId === userId;

      if (options.missingWebsite || !matchesOwner) {
        return {
          session: async () => null
        };
      }

      return {
        session: sessionLookup
      };
    }
  );

  const exists = t.mock.method(
    BusinessProfile,
    "exists",
    async ({ slug }) => {
      const existingSlugs = options.existingSlugs || [];

      if (existingSlugs.includes(slug)) {
        return { _id: "existing-website" };
      }

      if (
        options.slugFailures &&
        saveAttempts > 0 &&
        slug === "apex-hospital"
      ) {
        return { _id: "conflicting-website" };
      }

      return null;
    }
  );

  t.mock.method(Template, "findOne", () => ({
    session: async () =>
      options.templatesNotSeeded ? null : { _id: templateId }
  }));

  const saveOrder = t.mock.method(
    OrderPayment.prototype,
    "save",
    async function (settings) {
      if (options.orderError) {
        throw options.orderError;
      }

      savedOrders.push(this);

      return this;
    }
  );

  return {
    session,
    website,
    savedOrders,
    transaction,
    findOne,
    sessionLookup,
    exists,
    saveWebsite,
    saveOrder
  };
}

// Successful pricing plan checkout tests

const expectedPlans = [
  { name: "Basic", price: 999 },
  { name: "Standard", price: 1999 },
  { name: "Professional", price: 2999 },
  { name: "Premium", price: 3999 }
];

for (const plan of expectedPlans) {
  test(`Complete ${plan.name} plan checkout`, async (t) => {
    const mocks = setupCheckoutMocks(t);

    const response = await checkoutRequest()
      .send({
        businessProfileId: websiteId,
        planName: plan.name
      });

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);

    assert.equal(
      response.body.message,
      "Simulated payment successful and website published"
    );

    assert.equal(response.body.payment.planName, plan.name);
    assert.equal(response.body.payment.amount, plan.price);
    assert.equal(response.body.payment.currency, "INR");
    assert.equal(response.body.payment.paymentStatus, "paid");
    assert.equal(response.body.payment.simulated, true);

    assert.equal(response.body.website.selectedPlan, plan.name);
    assert.equal(response.body.website.isPaid, true);
    assert.equal(response.body.website.isPublished, true);

    assert.equal(mocks.website.price, plan.price);
    assert.equal(mocks.website.selectedPlan, plan.name);

    assert.equal(mocks.saveWebsite.mock.callCount(), 1);
    assert.equal(mocks.saveOrder.mock.callCount(), 1);
    assert.equal(mocks.savedOrders.length, 1);
  });
}

test("Basic checkout preserves previously saved founder details", async (t) => {
  const founder = {
    name: "Ravi Kumar",
    designation: "Managing Director",
    image: "https://example.com/founder.jpg",
    description: "Founder biography"
  };
  const mocks = setupCheckoutMocks(t, { website: { founder } });

  const response = await checkoutRequest()
    .send({ businessProfileId: websiteId, planName: "Basic" });

  assert.equal(response.status, 201);
  assert.equal(mocks.website.selectedPlan, "Basic");
  assert.deepEqual(mocks.website.founder, founder);
});
// Payment record verification

test("Store correct payment details", async (t) => {
  const mocks = setupCheckoutMocks(t);

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);

  const order = mocks.savedOrders[0];

  assert.equal(order.userId.toString(), userId);
  assert.equal(order.businessProfileId.toString(), websiteId);
  assert.equal(order.planName, "Professional");
  assert.equal(order.amount, 2999);
  assert.equal(order.paymentStatus, "paid");
  assert.equal(order.templateId.toString(), templateId);

  assert.equal(
    order.transactionId,
    response.body.payment.transactionId
  );

  assert.equal(
    order._id.toString(),
    response.body.payment.id
  );
});

test("Complete checkout before templates are seeded", async (t) => {
  const mocks = setupCheckoutMocks(t, { templatesNotSeeded: true });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);
  assert.equal(mocks.savedOrders[0].templateId, undefined);
  assert.equal(mocks.savedOrders[0].amount, 2999);
});

test("Generate valid simulated transaction ID", async (t) => {
  setupCheckoutMocks(t);

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);

  assert.match(
    response.body.payment.transactionId,
    /^SIM-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  );
});

test("Use same transaction session for lookup and both saves", async (t) => {
  const mocks = setupCheckoutMocks(t);

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);

  assert.equal(mocks.transaction.mock.callCount(), 1);

  assert.equal(
    mocks.sessionLookup.mock.calls[0].arguments[0],
    mocks.session
  );

  assert.equal(
    mocks.saveWebsite.mock.calls[0].arguments[0].session,
    mocks.session
  );

  assert.equal(
    mocks.saveOrder.mock.calls[0].arguments[0].session,
    mocks.session
  );
});

// Slug and publishing tests

test("Generate company-based website slug", async (t) => {
  setupCheckoutMocks(t);

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);
  assert.equal(response.body.website.slug, "apex-hospital");

  assert.equal(
    response.body.website.publicUrl,
    "http://localhost:5173/site/apex-hospital"
  );
});

test("Generate unique slug for duplicate company name", async (t) => {
  setupCheckoutMocks(t, {
    existingSlugs: ["apex-hospital"]
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);

  assert.equal(
    response.body.website.slug,
    "apex-hospital-2"
  );
});

test("Preserve existing website slug", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    website: {
      slug: "existing-hospital"
    }
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);

  assert.equal(
    response.body.website.slug,
    "existing-hospital"
  );

  assert.equal(mocks.exists.mock.callCount(), 0);
});

test("Remove trailing slash from public website URL", async (t) => {
  setupCheckoutMocks(t);

  const previousUrl = process.env.CLIENT_URL;

  try {
    process.env.CLIENT_URL = "http://localhost:5173/";

    const response = await checkoutRequest()
      .send(validCheckout);

    assert.equal(response.status, 201);

    assert.equal(
      response.body.website.publicUrl,
      "http://localhost:5173/site/apex-hospital"
    );
  } finally {
    process.env.CLIENT_URL = previousUrl;
  }
});

test("Use default frontend URL when CLIENT_URL is missing", async (t) => {
  setupCheckoutMocks(t);

  const previousUrl = process.env.CLIENT_URL;

  try {
    delete process.env.CLIENT_URL;

    const response = await checkoutRequest()
      .send(validCheckout);

    assert.equal(response.status, 201);

    assert.equal(
      response.body.website.publicUrl,
      "http://localhost:5173/site/apex-hospital"
    );
  } finally {
    process.env.CLIENT_URL = previousUrl;
  }
});

// Authentication tests

test("Reject checkout without authentication", async (t) => {
  const mocks = setupCheckoutMocks(t);

  const response = await request(app)
    .post("/api/orders/checkout")
    .send(validCheckout);

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(mocks.transaction.mock.callCount(), 0);
});

test("Reject checkout with invalid JWT", async (t) => {
  const mocks = setupCheckoutMocks(t);

  const response = await checkoutRequest("invalid-token")
    .send(validCheckout);

  assert.equal(response.status, 401);
  assert.equal(mocks.transaction.mock.callCount(), 0);
});

test("Reject checkout with expired JWT", async (t) => {
  const mocks = setupCheckoutMocks(t);

  const expiredToken = jwt.sign(
    { userId },
    testSecret,
    {
      algorithm: "HS256",
      expiresIn: -60
    }
  );

  const response = await checkoutRequest(expiredToken)
    .send(validCheckout);

  assert.equal(response.status, 401);
  assert.equal(mocks.transaction.mock.callCount(), 0);
});

// Checkout validation tests

const invalidRequests = [
  {
    title: "Reject invalid business profile ID",
    body: {
      ...validCheckout,
      businessProfileId: "123"
    }
  },
  {
    title: "Reject unsupported pricing plan",
    body: {
      ...validCheckout,
      planName: "Gold"
    }
  },
  {
    title: "Reject missing pricing plan",
    body: {
      businessProfileId: websiteId
    }
  },
  {
    title: "Reject empty checkout request",
    body: {}
  },
  {
    title: "Reject client-provided payment amount",
    body: {
      ...validCheckout,
      amount: 1
    }
  },
  {
    title: "Reject unauthorized payment status",
    body: {
      ...validCheckout,
      isPaid: true
    }
  },
  {
    title: "Reject unauthorized publication status",
    body: {
      ...validCheckout,
      isPublished: true
    }
  },
  {
    title: "Reject client-provided transaction ID",
    body: {
      ...validCheckout,
      transactionId: "FAKE-TRANSACTION"
    }
  },
  {
    title: "Reject client-provided user ID",
    body: {
      ...validCheckout,
      userId: otherUserId
    }
  }
];

for (const item of invalidRequests) {
  test(item.title, async (t) => {
    const mocks = setupCheckoutMocks(t);

    const response = await checkoutRequest()
      .send(item.body);

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);

    assert.equal(
      response.body.message,
      "Validation failed"
    );

    assert.ok(Array.isArray(response.body.errors));
    assert.ok(response.body.errors.length > 0);

    assert.equal(mocks.transaction.mock.callCount(), 0);
    assert.equal(mocks.saveWebsite.mock.callCount(), 0);
    assert.equal(mocks.saveOrder.mock.callCount(), 0);
  });
}

for (const [mockOutcome, paymentStatus, expectedHttpStatus] of [
  ["pending", "Pending", 202],
  ["failed", "Failed", 402]
]) {
  test(`Persist ${mockOutcome} mock checkout without publishing`, async (t) => {
    const mocks = setupCheckoutMocks(t);
    const response = await checkoutRequest().send({
      ...validCheckout,
      mockOutcome
    });

    assert.equal(response.status, expectedHttpStatus);
    assert.equal(response.body.success, false);
    assert.equal(response.body.payment.paymentStatus, paymentStatus);
    assert.match(response.body.message, /has not been published/);
    assert.equal(mocks.savedOrders.length, 1);
    assert.equal(mocks.savedOrders[0].paymentStatus, paymentStatus);
    assert.equal(mocks.website.isPaid, false);
    assert.equal(mocks.website.isPublished, false);
    assert.equal(mocks.saveWebsite.mock.callCount(), 0);
  });
}

// Ownership and duplicate payment tests

test("Reject payment for missing business profile", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    missingWebsite: true
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Business profile not found"
  );

  assert.equal(mocks.saveWebsite.mock.callCount(), 0);
  assert.equal(mocks.saveOrder.mock.callCount(), 0);
});

test("Prevent payment for another user's website", async (t) => {
  const mocks = setupCheckoutMocks(t);

  const response = await checkoutRequest(otherUserToken)
    .send(validCheckout);

  assert.equal(response.status, 404);

  assert.deepEqual(
    mocks.findOne.mock.calls[0].arguments[0],
    {
      _id: websiteId,
      userId: otherUserId,
      isDraft: { $ne: true }
    }
  );

  assert.equal(mocks.saveWebsite.mock.callCount(), 0);
  assert.equal(mocks.saveOrder.mock.callCount(), 0);
});

test("Reject duplicate payment", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    website: {
      isPaid: true,
      isPublished: true,
      selectedPlan: "Professional",
      price: 2999
    }
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 409);

  assert.equal(
    response.body.message,
    "Payment already completed"
  );

  assert.equal(mocks.saveWebsite.mock.callCount(), 0);
  assert.equal(mocks.saveOrder.mock.callCount(), 0);
});

test("Prevent changing plan through duplicate checkout", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    website: {
      isPaid: true,
      isPublished: true,
      selectedPlan: "Professional",
      price: 2999
    }
  });

  const response = await checkoutRequest()
    .send({
      ...validCheckout,
      planName: "Premium"
    });

  assert.equal(response.status, 409);

  assert.equal(mocks.website.selectedPlan, "Professional");
  assert.equal(mocks.website.price, 2999);

  assert.equal(mocks.saveWebsite.mock.callCount(), 0);
  assert.equal(mocks.saveOrder.mock.callCount(), 0);
});

// Slug conflict retry tests

test("Retry checkout after duplicate slug error", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    slugFailures: 1
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);

  assert.equal(
    response.body.website.slug,
    "apex-hospital-2"
  );

  assert.equal(mocks.transaction.mock.callCount(), 2);
  assert.equal(mocks.saveWebsite.mock.callCount(), 2);
  assert.equal(mocks.saveOrder.mock.callCount(), 1);
});

test("Retry duplicate slug identified by keyValue", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    slugFailures: 1,
    useKeyValue: true
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 201);
  assert.equal(mocks.transaction.mock.callCount(), 2);
  assert.equal(mocks.saveOrder.mock.callCount(), 1);
});

test("Stop after maximum five slug attempts", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    slugFailures: 5
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 409);

  assert.equal(
    response.body.message,
    "Unable to generate a unique website URL. Please retry"
  );

  assert.equal(mocks.transaction.mock.callCount(), 5);
  assert.equal(mocks.saveWebsite.mock.callCount(), 5);
  assert.equal(mocks.saveOrder.mock.callCount(), 0);
});

// Database failure tests

test("Handle transaction failure", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    transactionError: true
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Unable to complete checkout"
  );

  assert.equal(mocks.saveOrder.mock.callCount(), 0);
  assert.equal(response.body.error, undefined);
});

test("Handle business profile lookup failure", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    lookupError: true
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 500);
  assert.equal(mocks.saveWebsite.mock.callCount(), 0);
  assert.equal(mocks.saveOrder.mock.callCount(), 0);
});

test("Handle website save failure", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    websiteError: new Error("Website save failed")
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(mocks.saveWebsite.mock.callCount(), 1);
  assert.equal(mocks.saveOrder.mock.callCount(), 0);
});

test("Handle payment record save failure", async (t) => {
  const mocks = setupCheckoutMocks(t, {
    orderError: new Error("Payment save failed")
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 500);
  assert.equal(response.body.success, false);

  assert.equal(mocks.saveWebsite.mock.callCount(), 1);
  assert.equal(mocks.saveOrder.mock.callCount(), 1);
  assert.equal(mocks.savedOrders.length, 0);

  assert.equal(response.body.payment, undefined);
  assert.equal(response.body.website, undefined);
});

test("Do not retry unrelated duplicate transaction ID", async (t) => {
  const error = new Error("Duplicate transaction ID");

  error.code = 11000;

  error.keyPattern = {
    transactionId: 1
  };

  const mocks = setupCheckoutMocks(t, {
    orderError: error
  });

  const response = await checkoutRequest()
    .send(validCheckout);

  assert.equal(response.status, 500);
  assert.equal(mocks.transaction.mock.callCount(), 1);
  assert.equal(mocks.saveOrder.mock.callCount(), 1);
});

// Payment history tests

function mockPayments(t, payments, websites = []) {
  const find = t.mock.method(OrderPayment, "find", () => ({
    sort() {
      return this;
    },
    lean: async () => payments
  }));

  t.mock.method(BusinessProfile, "find", () => ({
    select() {
      return this;
    },
    lean: async () => websites
  }));

  return find;
}

test("List the user's payments with the company names", async (t) => {
  const payment = {
    _id: "555555555555555555555555",
    userId,
    businessProfileId: websiteId,
    planName: "Premium",
    amount: 3999,
    transactionId: "SIM-1",
    paymentStatus: "Success",
    createdAt: "2026-12-20T10:00:00.000Z"
  };

  const find = mockPayments(
    t,
    [payment, { ...payment, businessProfileId: templateId }],
    [{ _id: websiteId, companyName: "Apex Hospital" }]
  );

  const response = await request(app)
    .get("/api/orders")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.count, 2);

  assert.deepEqual(response.body.payments[0], {
    id: payment._id,
    websiteId,
    companyName: "Apex Hospital",
    planName: "Premium",
    amount: 3999,
    currency: "INR",
    transactionId: "SIM-1",
    paymentStatus: "Success",
    provider: "simulated",
    simulated: true,
    createdAt: payment.createdAt
  });

  // The payment of a deleted website stays in the list
  assert.equal(response.body.payments[1].companyName, null);

  assert.deepEqual(find.mock.calls[0].arguments[0], { userId });
});

test("Payment history includes pending and failed records", async (t) => {
  const payments = ["Pending", "Failed"].map((paymentStatus, index) => ({
    _id: `55555555555555555555555${index}`,
    userId,
    businessProfileId: websiteId,
    planName: "Basic",
    amount: 999,
    paymentStatus,
    createdAt: "2026-12-20T10:00:00.000Z"
  }));
  mockPayments(t, payments, [{ _id: websiteId, companyName: "Apex Hospital" }]);

  const response = await request(app)
    .get("/api/orders")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 200);
  assert.deepEqual(
    response.body.payments.map(({ paymentStatus }) => paymentStatus),
    ["Pending", "Failed"]
  );
  assert.equal(response.body.payments[0].transactionId, undefined);
});

test("Payment history needs a login", async (t) => {
  const find = mockPayments(t, []);

  const response = await request(app).get("/api/orders");

  assert.equal(response.status, 401);
  assert.equal(find.mock.callCount(), 0);
});

test("Handle a payment history database failure", async (t) => {
  mockPayments(t, []);
  t.mock.method(console, "error", () => {});

  t.mock.method(OrderPayment, "find", () => {
    throw new Error("Database failed");
  });

  const response = await request(app)
    .get("/api/orders")
    .set("Authorization", `Bearer ${token}`);

  assert.equal(response.status, 500);
  assert.equal(response.body.message, "Unable to retrieve payments");
});

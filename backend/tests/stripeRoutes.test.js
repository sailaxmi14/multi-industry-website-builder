import "./helpers/authVersion.js";
import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import mongoose from "mongoose";
import request from "supertest";
import Stripe from "stripe";

import {
  bearer,
  otherUserId,
  query,
  userId,
  websiteId
} from "./helpers/login.js";

import app from "../app.js";
import orderRoutes from "../routes/orderRoutes.js";
import { getStripe } from "../config/stripe.js";
import BusinessProfile from "../models/BusinessProfile.js";
import OrderPayment from "../models/OrderPayment.js";
import Template from "../models/Template.js";

// The order routes without the rate limits of app.js
const orderApp = express();

orderApp.use(express.json());
orderApp.use("/api/orders", orderRoutes);

const webhookSecret = "whsec_test";
const paymentId = "pi_123";

const checkoutBody = {
  businessProfileId: websiteId,
  planName: "Professional"
};

// A paid session, as Stripe returns it
const paidSession = {
  id: "cs_test_abc123",
  object: "checkout.session",
  payment_status: "paid",
  payment_intent: paymentId,
  amount_total: 299900,
  currency: "inr",
  metadata: { userId, ...checkoutBody }
};

const paidWebsite = {
  slug: "apex-hospital",
  selectedPlan: "Professional",
  price: 2999,
  isPaid: true,
  isPublished: true
};

const savedOrder = {
  _id: "555555555555555555555555",
  transactionId: paymentId,
  planName: "Professional",
  amount: 2999,
  paymentStatus: "paid"
};

beforeEach(() => {
  process.env.CLIENT_URL = "http://localhost:5173/";
  process.env.STRIPE_SECRET_KEY = "sk_test_fake";
  process.env.STRIPE_WEBHOOK_SECRET = webhookSecret;
});

const post = (path, body) =>
  request(orderApp)
    .post(`/api/orders/stripe/${path}`)
    .set("Authorization", bearer())
    .send(body);

const confirm = () => post("confirm", { sessionId: paidSession.id });

// Stands in for Stripe, so that no test uses the network
function mockStripe(t, method, answer) {
  return t.mock.method(getStripe().checkout.sessions, method, async () => {
    if (answer instanceof Error) throw answer;

    return answer;
  });
}

// Stands in for the database. `website: null` means that it was deleted.
function mockDatabase(t, { website = {}, orders = [] } = {}) {
  const stored = website && {
    _id: websiteId,
    companyName: "Apex Hospital",
    isPaid: false,
    isPublished: false,
    save: async () => {},
    ...website
  };

  t.mock.method(
    mongoose.connection,
    "transaction",
    async (callback) => callback({})
  );

  t.mock.method(BusinessProfile, "findOne", (filter) => {
    const isOwner = filter._id === websiteId && filter.userId === userId;
    const result = isOwner ? stored : null;

    return { ...query(result), session: async () => result };
  });

  t.mock.method(BusinessProfile, "exists", async () => null);

  t.mock.method(Template, "findOne", () => ({ session: async () => null }));

  t.mock.method(OrderPayment, "findOne", ({ transactionId }) => ({
    session: async () =>
      orders.find((order) => order.transactionId === transactionId) ?? null
  }));

  t.mock.method(OrderPayment.prototype, "save", async function () {
    orders.push(this);
  });

  return { website: stored, orders };
}

// Setup

test("Stripe is offered only with a test key", async (t) => {
  const warn = t.mock.method(console, "warn", () => {});

  const keys = [
    ["sk_test_fake", true],
    ["rk_test_fake", true],
    ["", false],
    ["sk_live_fake", false],
    ["something else", false]
  ];

  for (const [key, stripe] of keys) {
    process.env.STRIPE_SECRET_KEY = key;

    const response = await request(orderApp)
      .get("/api/orders/methods")
      .set("Authorization", bearer());

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, { success: true, stripe });
  }

  // One warning for each wrong key, and never the key itself
  assert.equal(warn.mock.callCount(), 2);
  assert.equal(warn.mock.calls[0].arguments.join().includes("fake"), false);
});

test("The Stripe client is created once and warns once", (t) => {
  const warn = t.mock.method(console, "warn", () => {});

  assert.equal(getStripe(), getStripe());

  process.env.STRIPE_SECRET_KEY = "sk_live_fake";

  assert.equal(getStripe(), null);
  assert.equal(getStripe(), null);
  assert.equal(warn.mock.callCount(), 1);
});

test("Every Stripe route of the user needs a login", async () => {
  const responses = await Promise.all([
    request(orderApp).get("/api/orders/methods"),
    request(orderApp).post("/api/orders/stripe/session").send(checkoutBody),
    request(orderApp)
      .post("/api/orders/stripe/confirm")
      .send({ sessionId: paidSession.id })
  ]);

  for (const response of responses) {
    assert.equal(response.status, 401);
  }
});

for (const key of ["", "sk_live_fake"]) {
  test(`No Stripe payment with the key "${key}"`, async (t) => {
    t.mock.method(console, "warn", () => {});
    process.env.STRIPE_SECRET_KEY = key;

    for (const response of [
      await post("session", checkoutBody),
      await confirm(),
      await sendEvent()
    ]) {
      assert.equal(response.status, 503);
      assert.equal(response.body.success, false);
    }
  });
}

// Open the payment page

test("Open a Stripe payment page for the plan", async (t) => {
  mockDatabase(t);

  const url = "https://checkout.stripe.com/c/pay/cs_test_abc123";
  const create = mockStripe(t, "create", { url });

  const response = await post("session", checkoutBody);

  assert.equal(response.status, 201);
  assert.deepEqual(response.body, { success: true, url });

  const returnUrl = `http://localhost:5173/templates?id=${websiteId}`;

  assert.deepEqual(create.mock.calls[0].arguments[0], {
    mode: "payment",
    line_items: [{
      price_data: {
        currency: "inr",
        unit_amount: 299900,
        product_data: {
          name: "Professional website template",
          description: "Website for Apex Hospital"
        }
      },
      quantity: 1
    }],
    metadata: { userId, ...checkoutBody },
    client_reference_id: websiteId,
    billing_address_collection: "required",
    success_url: `${returnUrl}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${returnUrl}&payment=cancelled`
  });
});

const refusedSessions = [
  ["an unknown plan", 400, { ...checkoutBody, planName: "Gold" }],
  ["a price from the browser", 400, { ...checkoutBody, amount: 1 }],
  ["a website of another user", 404, checkoutBody, { website: null }],
  ["a paid website", 409, checkoutBody, { website: paidWebsite }]
];

for (const [name, status, body, stored] of refusedSessions) {
  test(`No payment page for ${name}`, async (t) => {
    mockDatabase(t, stored);

    const create = mockStripe(t, "create", { url: "https://example.com" });
    const response = await post("session", body);

    assert.equal(response.status, status);
    assert.equal(response.body.success, false);
    assert.equal(create.mock.callCount(), 0);
  });
}

test("Look up the website with the ID of the logged-in user", async (t) => {
  mockDatabase(t);
  mockStripe(t, "create", { url: "https://example.com" });

  const response = await post("session", checkoutBody)
    .set("Authorization", bearer(otherUserId));

  assert.equal(response.status, 404);
});

test("Answer 502 when Stripe fails", async (t) => {
  mockDatabase(t);
  t.mock.method(console, "error", () => {});

  const error = new Stripe.errors.StripeConnectionError({
    message: "secret details"
  });

  mockStripe(t, "create", error);
  mockStripe(t, "retrieve", error);

  for (const response of [
    await post("session", checkoutBody),
    await confirm()
  ]) {
    assert.equal(response.status, 502);
    assert.equal(JSON.stringify(response.body).includes("secret"), false);
  }
});

// Confirm the payment

test("Publish the website after a Stripe payment", async (t) => {
  const { website, orders } = mockDatabase(t);
  const retrieve = mockStripe(t, "retrieve", paidSession);

  const response = await confirm();

  assert.equal(response.status, 200);
  assert.equal(retrieve.mock.calls[0].arguments[0], paidSession.id);

  assert.deepEqual(response.body, {
    success: true,
    message: "Payment successful and website published",
    payment: {
      id: String(orders[0]._id),
      transactionId: paymentId,
      planName: "Professional",
      amount: 2999,
      currency: "INR",
      paymentStatus: "paid",
      provider: "stripe",
      simulated: false
    },
    website: {
      id: websiteId,
      companyName: "Apex Hospital",
      slug: "apex-hospital",
      selectedPlan: "Professional",
      isPaid: true,
      isPublished: true,
      publicUrl: "http://localhost:5173/site/apex-hospital"
    }
  });

  assert.equal(website.price, 2999);
  assert.equal(orders.length, 1);
  assert.equal(String(orders[0].userId), userId);
});

test("Use the session ID when there is no payment ID", async (t) => {
  mockDatabase(t);
  mockStripe(t, "retrieve", { ...paidSession, payment_intent: null });

  const { body } = await confirm();

  assert.equal(body.payment.transactionId, paidSession.id);
  assert.equal(body.payment.provider, "stripe");
});

test("Confirming twice returns the saved payment", async (t) => {
  const { orders } = mockDatabase(t);
  mockStripe(t, "retrieve", paidSession);

  const first = await confirm();
  const second = await confirm();

  assert.equal(second.status, 200);
  assert.deepEqual(second.body, first.body);
  assert.equal(orders.length, 1);
});

test("The webhook and the page confirm at the same moment", async (t) => {
  const { website, orders } = mockDatabase(t);
  mockStripe(t, "retrieve", paidSession);

  // The webhook saves first, so MongoDB refuses this save ...
  website.save = async () => {
    orders.push(savedOrder);
    throw new Error("WriteConflict");
  };

  // ... and its driver runs the transaction again
  t.mock.method(
    mongoose.connection,
    "transaction",
    (callback) => callback({}).catch(() => callback({}))
  );

  const response = await confirm();

  assert.equal(response.status, 200);
  assert.equal(response.body.payment.id, savedOrder._id);
  assert.equal(orders.length, 1);
});

const refusedPayments = [
  ["of another user", 404, {
    metadata: { ...paidSession.metadata, userId: otherUserId }
  }],
  ["without details", 404, { metadata: null }],
  ["that is not complete", 402, { payment_status: "unpaid" }],
  ["with a smaller amount", 400, { amount_total: 100 }],
  ["in another currency", 400, { currency: "usd" }],
  ["for an unknown plan", 400, {
    metadata: { ...paidSession.metadata, planName: "Gold" }
  }]
];

for (const [name, status, changes] of refusedPayments) {
  test(`Refuse a payment ${name}`, async (t) => {
    const { website, orders } = mockDatabase(t);
    mockStripe(t, "retrieve", { ...paidSession, ...changes });

    const response = await confirm();

    assert.equal(response.status, status);
    assert.equal(response.body.success, false);
    assert.equal(website.isPaid, false);
    assert.equal(orders.length, 0);
  });
}

test("Refuse a second payment for the same website", async (t) => {
  const { orders } = mockDatabase(t, {
    website: paidWebsite,
    orders: [{ ...savedOrder, transactionId: "pi_other" }]
  });

  mockStripe(t, "retrieve", paidSession);

  const response = await confirm();

  assert.equal(response.status, 409);
  assert.equal(response.body.message, "Payment already completed");
  assert.equal(orders.length, 1);
});

test("Answer 404 for a session that Stripe does not know", async (t) => {
  mockStripe(t, "retrieve", new Stripe.errors.StripeInvalidRequestError({
    code: "resource_missing",
    message: "No such checkout.session"
  }));

  const response = await confirm();

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Payment not found");
});

test("Answer 500 when the payment cannot be saved", async (t) => {
  mockDatabase(t, {
    website: {
      save: async () => {
        throw new Error("Database failed");
      }
    }
  });

  mockStripe(t, "retrieve", paidSession);
  t.mock.method(console, "error", () => {});

  assert.equal((await confirm()).status, 500);
});

const invalidConfirmations = [
  { sessionId: "cs_live_abc123" },
  { sessionId: "cs_test_abc/../123" },
  { sessionId: { $ne: "" } },
  { sessionId: paidSession.id, userId: otherUserId },
  {}
];

for (const body of invalidConfirmations) {
  test(`Refuse the confirmation ${JSON.stringify(body)}`, async (t) => {
    const retrieve = mockStripe(t, "retrieve", paidSession);
    const response = await post("confirm", body);

    assert.equal(response.status, 400);
    assert.equal(response.body.message, "Validation failed");
    assert.equal(retrieve.mock.callCount(), 0);
  });
}

// Webhook. These tests use app.js, because it reads the raw body.

function sendEvent(changes = {}, options = {}) {
  const payload = JSON.stringify({
    id: "evt_1",
    object: "event",
    type: options.type ?? "checkout.session.completed",
    data: { object: { ...paidSession, ...changes } }
  });

  const signature = Stripe.webhooks.generateTestHeaderString({
    payload,
    secret: options.secret ?? webhookSecret,
    timestamp: options.timestamp
  });

  return request(app)
    .post("/api/orders/stripe/webhook")
    .set("Content-Type", "application/json")
    .set("Stripe-Signature", signature)
    .send(options.sentPayload ?? payload);
}

for (const type of [
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded"
]) {
  test(`Publish the website after the event ${type}`, async (t) => {
    const { website, orders } = mockDatabase(t);
    const response = await sendEvent({}, { type });

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, { received: true });

    assert.equal(website.isPublished, true);
    assert.equal(website.selectedPlan, "Professional");
    assert.equal(orders[0].transactionId, paymentId);
  });
}

test("The page can confirm after the webhook was faster", async (t) => {
  const { orders } = mockDatabase(t);
  mockStripe(t, "retrieve", paidSession);

  await sendEvent();
  const response = await confirm();

  assert.equal(response.status, 200);
  assert.equal(response.body.payment.id, String(orders[0]._id));
  assert.equal(orders.length, 1);
});

const wrongSignatures = [
  ["another secret", { secret: "whsec_other" }],
  ["a changed body", { sentPayload: JSON.stringify({ id: "evt_1" }) }],
  ["an old signature", { timestamp: 1000000000 }]
];

for (const [name, options] of wrongSignatures) {
  test(`Refuse a webhook with ${name}`, async (t) => {
    const { website } = mockDatabase(t);
    t.mock.method(console, "error", () => {});

    const response = await sendEvent({}, options);

    assert.equal(response.status, 400);
    assert.equal(response.body.message, "Invalid Stripe signature");
    assert.equal(website.isPaid, false);
  });
}

test("Refuse a webhook without a signature", async (t) => {
  t.mock.method(console, "error", () => {});

  const response = await request(app)
    .post("/api/orders/stripe/webhook")
    .send({ type: "checkout.session.completed" });

  assert.equal(response.status, 400);
});

test("The webhook needs its own secret", async () => {
  delete process.env.STRIPE_WEBHOOK_SECRET;

  assert.equal((await sendEvent()).status, 503);
});

// Stripe must not repeat these events, so the answer is 200
const ignoredEvents = [
  ["of another type", {}, { type: "payment_intent.created" }],
  ["of an unfinished payment", { payment_status: "unpaid" }],
  ["with a wrong amount", { amount_total: 100 }],
  ["of something else in the same Stripe account", { metadata: {} }]
];

for (const [name, changes, options] of ignoredEvents) {
  test(`Ignore an event ${name}`, async (t) => {
    const { website, orders } = mockDatabase(t);
    t.mock.method(console, "error", () => {});

    const response = await sendEvent(changes, options);

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, { received: true });
    assert.equal(website.isPaid, false);
    assert.equal(orders.length, 0);
  });
}

for (const [name, website] of [
  ["a deleted website", null],
  ["a website that was paid before", paidWebsite]
]) {
  test(`Stripe stops sending the payment of ${name}`, async (t) => {
    const { orders } = mockDatabase(t, { website });
    t.mock.method(console, "error", () => {});

    assert.equal((await sendEvent()).status, 200);
    assert.equal(orders.length, 0);
  });
}

const temporaryFailures = [
  ["the database fails", new Error("Database failed")],
  ["no website address is free", Object.assign(new Error("Duplicate slug"), {
    code: 11000,
    keyPattern: { slug: 1 }
  })]
];

for (const [name, error] of temporaryFailures) {
  test(`Stripe sends the event again when ${name}`, async (t) => {
    mockDatabase(t);
    t.mock.method(console, "error", () => {});

    t.mock.method(mongoose.connection, "transaction", async () => {
      throw error;
    });

    assert.equal((await sendEvent()).status, 500);
  });
}

// The way of paying in the payment lists

test("The payment lists show how each payment was made", async (t) => {
  const payments = [
    { ...savedOrder, businessProfileId: websiteId },
    { ...savedOrder, businessProfileId: websiteId, transactionId: "SIM-1" }
  ];

  t.mock.method(OrderPayment, "find", () => query(payments));
  t.mock.method(BusinessProfile, "find", () => query([]));

  const { body } = await request(orderApp)
    .get("/api/orders")
    .set("Authorization", bearer());

  assert.deepEqual(
    body.payments.map(({ provider, simulated }) => [provider, simulated]),
    [["stripe", false], ["simulated", true]]
  );
});

for (const [transactionId, provider] of [
  [paymentId, "stripe"],
  ["SIM-1", "simulated"]
]) {
  test(`The payment of one website shows ${provider}`, async (t) => {
    t.mock.method(BusinessProfile, "exists", async () => ({ _id: websiteId }));

    t.mock.method(
      OrderPayment,
      "findOne",
      () => query({ ...savedOrder, transactionId })
    );

    const { body } = await request(orderApp)
      .get(`/api/orders/website/${websiteId}`)
      .set("Authorization", bearer());

    assert.equal(body.payment.provider, provider);
    assert.equal(body.payment.simulated, provider === "simulated");
  });
}

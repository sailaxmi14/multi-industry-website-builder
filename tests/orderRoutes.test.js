import test, { after } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import orderRoutes from "../routes/orderRoutes.js";
import BusinessProfile from "../models/BusinessProfile.js";
import OrderPayment from "../models/OrderPayment.js";
import Template from "../models/Template.js";

// Express test application
const app = express();

app.use(express.json());
app.use("/api/orders", orderRoutes);

// Test environment configuration
const oldSecret = process.env.JWT_SECRET;
const oldUrl = process.env.CLIENT_URL;

const secret = randomBytes(32).toString("hex");
const url = "http://localhost:5173";

process.env.JWT_SECRET = secret;
process.env.CLIENT_URL = url;

// Restore original environment variables
after(() => {
  if (oldSecret === undefined) {
    delete process.env.JWT_SECRET;
  } else {
    process.env.JWT_SECRET = oldSecret;
  }

  if (oldUrl === undefined) {
    delete process.env.CLIENT_URL;
  } else {
    process.env.CLIENT_URL = oldUrl;
  }
});

// Test user and website IDs
const userId = "111111111111111111111111";
const otherId = "222222222222222222222222";
const websiteId = "333333333333333333333333";

// Generate authentication tokens
const token = jwt.sign(
  { userId },
  secret,
  { expiresIn: "1h" }
);

const otherToken = jwt.sign(
  { userId: otherId },
  secret,
  { expiresIn: "1h" }
);

const expired = jwt.sign(
  { userId },
  secret,
  { expiresIn: -60 }
);

// Valid checkout request
const valid = {
  businessProfileId: websiteId,
  planName: "Professional"
};

// Mock pricing templates
const plans = [
  {
    name: "Basic",
    price: 999
  },
  {
    name: "Standard",
    price: 1999
  },
  {
    name: "Professional",
    price: 2999
  },
  {
    name: "Premium",
    price: 3999
  }
].map((plan) => ({
  ...plan,
  _id: new mongoose.Types.ObjectId()
}));

// Checkout API request helper
function checkout(body = valid, auth = token) {
  const req = request(app)
    .post("/api/orders/checkout");

  if (auth) {
    req.set("Authorization", "Bearer " + auth);
  }

  return req.send(body);
}

// Mock database operations
function setup(t, options = {}) {
  const session = {
    id: "test-session"
  };

  const orders = [];

  const initial = {
    _id: websiteId,
    userId,
    companyName: "Apex Hospital",
    isPaid: false,
    isPublished: false,
    ...options.website
  };

  let attempts = 0;

  // Mock website save
  const saveWebsite = t.mock.fn(async () => {
    attempts++;

    if (attempts <= (options.conflicts || 0)) {
      const error = new Error("Duplicate slug");

      error.code = 11000;

      if (options.keyValue) {
        error.keyValue = {
          slug: "apex-hospital"
        };
      } else {
        error.keyPattern = {
          slug: 1
        };
      }

      throw error;
    }

    if (options.fail === "website") {
      throw new Error("Website save failed");
    }
  });

  let website;

  // Mock MongoDB transaction
  const transaction = t.mock.method(
    mongoose.connection,
    "transaction",
    async (fn) => {
      if (options.fail === "transaction") {
        throw new Error("Transaction failed");
      }

      website = {
        ...initial,
        save: saveWebsite
      };

      return fn(session);
    }
  );

  // Mock business profile lookup
  const find = t.mock.method(
    BusinessProfile,
    "findOne",
    (filter) => ({
      session: async (current) => {
        assert.equal(current, session);

        if (options.fail === "lookup") {
          throw new Error("Lookup failed");
        }

        if (
          options.missing ||
          filter._id !== websiteId ||
          filter.userId !== userId
        ) {
          return null;
        }

        return website;
      }
    })
  );

  // Mock template database lookup
  const lookup = t.mock.method(
    Template,
    "exists",
    (filter) => ({
      session: async (current) => {
        assert.equal(current, session);

        const plan = plans.find(
          (p) => p.name === filter.name
        );

        if (
          options.unavailable ||
          !plan ||
          filter.price !== plan.price ||
          filter.isActive !== true
        ) {
          return null;
        }

        return {
          _id: plan._id
        };
      }
    })
  );

  // Mock duplicate slug verification
  const exists = t.mock.method(
    BusinessProfile,
    "exists",
    async ({ slug }) => {
      const taken =
        options.taken ||
        (options.conflicts && attempts > 0);

      return taken && slug === "apex-hospital"
        ? { _id: websiteId }
        : null;
    }
  );

  // Mock payment record save
  const saveOrder = t.mock.method(
    OrderPayment.prototype,
    "save",
    async function () {
      if (options.fail === "order") {
        throw new Error("Order save failed");
      }

      if (options.fail === "duplicate") {
        throw Object.assign(
          new Error("Duplicate transaction"),
          {
            code: 11000,
            keyPattern: {
              transactionId: 1
            }
          }
        );
      }

      orders.push(this);

      return this;
    }
  );

  return {
    session,
    transaction,
    find,
    lookup,
    exists,
    saveWebsite,
    saveOrder,
    orders,

    get website() {
      return website;
    }
  };
}

// Verify no database writes occurred
function noWrites(m) {
  assert.equal(
    m.saveWebsite.mock.callCount(),
    0
  );

  assert.equal(
    m.saveOrder.mock.callCount(),
    0
  );
}

// Successful checkout for all four pricing plans
for (const plan of plans) {
  test(
    "Complete " + plan.name + " plan checkout",
    async (t) => {
      const m = setup(t);

      const res = await checkout({
        ...valid,
        planName: plan.name
      });

      assert.equal(res.status, 201);

      const {
        success,
        message,
        payment,
        website
      } = res.body;

      assert.equal(success, true);

      assert.equal(
        message,
        "Simulated payment successful and website published"
      );

      assert.equal(payment.planName, plan.name);
      assert.equal(payment.amount, plan.price);
      assert.equal(payment.currency, "INR");

      assert.equal(
        payment.paymentStatus,
        "Success"
      );

      assert.equal(payment.simulated, true);

      assert.equal(website.selectedPlan, plan.name);
      assert.equal(website.isPaid, true);
      assert.equal(website.isPublished, true);

      assert.equal(m.website.price, plan.price);
      assert.equal(m.website.selectedPlan, plan.name);

      assert.equal(
        m.saveWebsite.mock.callCount(),
        1
      );

      assert.equal(
        m.saveOrder.mock.callCount(),
        1
      );

      assert.equal(m.orders.length, 1);

      assert.equal(
        m.lookup.mock.callCount(),
        1
      );

      // Verify correct template ID is stored
      assert.equal(
        String(m.orders[0].templateId),
        String(plan._id)
      );
    }
  );
}

// Payment record verification
test("Store correct payment details", async (t) => {
  const m = setup(t);

  const res = await checkout();

  assert.equal(res.status, 201);

  const order = m.orders[0];

  assert.equal(
    String(order.userId),
    userId
  );

  assert.equal(
    String(order.businessProfileId),
    websiteId
  );

  assert.equal(order.planName, "Professional");
  assert.equal(order.amount, 2999);
  assert.equal(order.paymentStatus, "Success");

  assert.equal(
    order.transactionId,
    res.body.payment.transactionId
  );

  assert.equal(
    String(order._id),
    res.body.payment.id
  );
});

// Transaction ID verification
test(
  "Generate valid simulated transaction ID",
  async (t) => {
    setup(t);

    const res = await checkout();

    assert.equal(res.status, 201);

    assert.match(
      res.body.payment.transactionId,
      /^SIM-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    );
  }
);

// Transaction session verification
test(
  "Use same transaction session for both lookups and saves",
  async (t) => {
    const m = setup(t);

    const res = await checkout();

    assert.equal(res.status, 201);

    assert.equal(
      m.transaction.mock.callCount(),
      1
    );

    assert.equal(
      m.saveWebsite.mock.calls[0].arguments[0].session,
      m.session
    );

    assert.equal(
      m.saveOrder.mock.calls[0].arguments[0].session,
      m.session
    );
  }
);

// Reject unavailable template
test(
  "Reject unavailable template before saving",
  async (t) => {
    const m = setup(t, {
      unavailable: true
    });

    const res = await checkout();

    assert.equal(res.status, 409);

    assert.equal(
      res.body.message,
      "Selected template is unavailable"
    );

    assert.equal(m.website.isPaid, false);
    assert.equal(m.website.isPublished, false);

    noWrites(m);
  }
);

// Generate company-based slug
test(
  "Generate company-based website slug",
  async (t) => {
    setup(t);

    const res = await checkout();

    assert.equal(res.status, 201);

    assert.equal(
      res.body.website.slug,
      "apex-hospital"
    );

    assert.equal(
      res.body.website.publicUrl,
      url + "/site/apex-hospital"
    );
  }
);

// Duplicate company slug
test(
  "Generate unique slug for duplicate company name",
  async (t) => {
    setup(t, {
      taken: true
    });

    const res = await checkout();

    assert.equal(res.status, 201);

    assert.equal(
      res.body.website.slug,
      "apex-hospital-2"
    );
  }
);

// Preserve existing slug
test(
  "Preserve existing website slug",
  async (t) => {
    const m = setup(t, {
      website: {
        slug: "existing-hospital"
      }
    });

    const res = await checkout();

    assert.equal(res.status, 201);

    assert.equal(
      res.body.website.slug,
      "existing-hospital"
    );

    assert.equal(
      m.exists.mock.callCount(),
      0
    );
  }
);

// Frontend URL verification
for (const [title, value] of [
  [
    "Remove trailing slash from public website URL",
    url + "/"
  ],
  [
    "Use default frontend URL when CLIENT_URL is missing",
    null
  ]
]) {
  test(title, async (t) => {
    setup(t);

    t.after(() => {
      process.env.CLIENT_URL = url;
    });

    if (value === null) {
      delete process.env.CLIENT_URL;
    } else {
      process.env.CLIENT_URL = value;
    }

    const res = await checkout();

    assert.equal(res.status, 201);

    assert.equal(
      res.body.website.publicUrl,
      url + "/site/apex-hospital"
    );
  });
}

// Authentication tests
for (const [title, auth] of [
  ["without authentication", null],
  ["with invalid JWT", "invalid-token"],
  ["with expired JWT", expired]
]) {
  test(
    "Reject checkout " + title,
    async (t) => {
      const m = setup(t);

      const res = await checkout(valid, auth);

      assert.equal(res.status, 401);
      assert.equal(res.body.success, false);

      assert.equal(
        m.transaction.mock.callCount(),
        0
      );

      noWrites(m);
    }
  );
}

// Checkout input validation
for (const [title, body] of [
  [
    "invalid business profile ID",
    {
      ...valid,
      businessProfileId: "123"
    }
  ],
  [
    "unsupported pricing plan",
    {
      ...valid,
      planName: "Gold"
    }
  ],
  [
    "missing pricing plan",
    {
      businessProfileId: websiteId
    }
  ],
  [
    "empty checkout request",
    {}
  ],
  [
    "client-provided payment amount",
    {
      ...valid,
      amount: 1
    }
  ],
  [
    "unauthorized payment status",
    {
      ...valid,
      isPaid: true
    }
  ],
  [
    "unauthorized publication status",
    {
      ...valid,
      isPublished: true
    }
  ],
  [
    "client-provided transaction ID",
    {
      ...valid,
      transactionId: "FAKE"
    }
  ],
  [
    "client-provided user ID",
    {
      ...valid,
      userId: otherId
    }
  ]
]) {
  test(
    "Reject " + title,
    async (t) => {
      const m = setup(t);

      const res = await checkout(body);

      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);

      assert.equal(
        res.body.message,
        "Validation failed"
      );

      assert.ok(
        Array.isArray(res.body.errors) &&
        res.body.errors.length > 0
      );

      assert.equal(
        m.transaction.mock.callCount(),
        0
      );

      noWrites(m);
    }
  );
}

// Missing business profile
test(
  "Reject payment for missing business profile",
  async (t) => {
    const m = setup(t, {
      missing: true
    });

    const res = await checkout();

    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);

    assert.equal(
      res.body.message,
      "Business profile not found"
    );

    noWrites(m);
  }
);

// Website ownership verification
test(
  "Prevent payment for another user's website",
  async (t) => {
    const m = setup(t);

    const res = await checkout(
      valid,
      otherToken
    );

    assert.equal(res.status, 404);

    assert.deepEqual(
      m.find.mock.calls[0].arguments[0],
      {
        _id: websiteId,
        userId: otherId
      }
    );

    noWrites(m);
  }
);

// Duplicate payment prevention
for (const planName of [
  "Professional",
  "Premium"
]) {
  test(
    "Reject repeat checkout for " + planName,
    async (t) => {
      const m = setup(t, {
        website: {
          isPaid: true,
          isPublished: true,
          selectedPlan: "Professional",
          price: 2999
        }
      });

      const res = await checkout({
        ...valid,
        planName
      });

      assert.equal(res.status, 409);

      assert.equal(
        res.body.message,
        "Payment already completed"
      );

      assert.equal(
        m.website.selectedPlan,
        "Professional"
      );

      assert.equal(m.website.price, 2999);

      assert.equal(
        m.lookup.mock.callCount(),
        0
      );

      noWrites(m);
    }
  );
}

// Duplicate slug retry verification
for (const keyValue of [false, true]) {
  test(
    "Retry duplicate slug using " +
      (keyValue ? "keyValue" : "keyPattern"),

    async (t) => {
      const m = setup(t, {
        conflicts: 1,
        keyValue
      });

      const res = await checkout();

      assert.equal(res.status, 201);

      assert.equal(
        res.body.website.slug,
        "apex-hospital-2"
      );

      assert.equal(
        m.transaction.mock.callCount(),
        2
      );

      assert.equal(
        m.saveWebsite.mock.callCount(),
        2
      );

      assert.equal(
        m.saveOrder.mock.callCount(),
        1
      );
    }
  );
}

// Maximum slug generation attempts
test(
  "Stop after maximum five slug attempts",
  async (t) => {
    const m = setup(t, {
      conflicts: 5
    });

    const res = await checkout();

    assert.equal(res.status, 409);

    assert.equal(
      res.body.message,
      "Unable to generate a unique website URL. Please retry"
    );

    assert.equal(
      m.transaction.mock.callCount(),
      5
    );

    assert.equal(
      m.saveWebsite.mock.callCount(),
      5
    );

    assert.equal(
      m.saveOrder.mock.callCount(),
      0
    );
  }
);

// Database failure handling
for (const [
  fail,
  websiteSaves,
  orderSaves
] of [
  ["transaction", 0, 0],
  ["lookup", 0, 0],
  ["website", 1, 0],
  ["order", 1, 1],
  ["duplicate", 1, 1]
]) {
  test(
    "Handle database failure - " + fail,
    async (t) => {
      const m = setup(t, {
        fail
      });

      const res = await checkout();

      assert.equal(res.status, 500);
      assert.equal(res.body.success, false);

      assert.equal(
        res.body.message,
        "Unable to complete checkout"
      );

      assert.equal(res.body.error, undefined);
      assert.equal(res.body.payment, undefined);
      assert.equal(res.body.website, undefined);

      assert.equal(
        m.transaction.mock.callCount(),
        1
      );

      assert.equal(
        m.saveWebsite.mock.callCount(),
        websiteSaves
      );

      assert.equal(
        m.saveOrder.mock.callCount(),
        orderSaves
      );

      assert.equal(m.orders.length, 0);
    }
  );
}
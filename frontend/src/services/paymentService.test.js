import test from "node:test";
import assert from "node:assert/strict";

import api from "./api.js";
import { payWithoutStripe } from "./paymentService.js";

const websiteId = "333333333333333333333333";

test("Default simulated checkout requests a successful mock payment", async (t) => {
  const post = t.mock.method(api, "post", async (url, body) => {
    assert.equal(url, "/orders/checkout");
    assert.deepEqual(body, {
      businessProfileId: websiteId,
      planName: "Basic",
      mockOutcome: "success"
    });

    return { data: { success: true, payment: { paymentStatus: "paid" } } };
  });

  const result = await payWithoutStripe(websiteId, "Basic");

  assert.equal(result.payment.paymentStatus, "paid");
  assert.equal(post.mock.callCount(), 1);
});

test("Pending mock checkout is reported as an unsuccessful saved attempt", async (t) => {
  t.mock.method(api, "post", async () => ({
    data: {
      success: false,
      message: "Simulated payment pending. The website has not been published.",
      payment: { paymentStatus: "Pending" }
    }
  }));

  await assert.rejects(
    payWithoutStripe(websiteId, "Standard", "pending"),
    (error) => {
      assert.equal(error.paymentStatus, "Pending");
      assert.equal(error.refused, true);
      assert.match(error.message, /has not been published/);
      return true;
    }
  );
});

test("Failed mock checkout carries status from an HTTP 402 response", async (t) => {
  t.mock.method(api, "post", async () => {
    throw {
      response: {
        status: 402,
        data: {
          message: "Simulated payment failed. The website has not been published.",
          payment: { paymentStatus: "Failed" }
        }
      }
    };
  });

  await assert.rejects(
    payWithoutStripe(websiteId, "Professional", "failed"),
    (error) => {
      assert.equal(error.paymentStatus, "Failed");
      assert.equal(error.refused, true);
      return true;
    }
  );
});
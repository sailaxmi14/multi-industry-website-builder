import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

import BusinessProfile from "../models/BusinessProfile.js";
import OrderPayment from "../models/OrderPayment.js";

import { pricingPlans } from "../config/pricing.js";
import { checkoutSchema } from "../validators/orderValidator.js";

import publishWebsite, {
  recordMockAttempt
} from "../services/publishWebsite.js";
import paymentSource from "../utils/paymentSource.js";

export const checkout = async (req, res) => {
  try {
    const validation = checkoutSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
    }

    const { businessProfileId, planName, mockOutcome } = validation.data;

    const userId = req.user.userId;

    const selectedPlan = pricingPlans.find(
      (plan) => plan.name === planName
    );

    if (!selectedPlan) {
      return res.status(400).json({
        success: false,
        message: "Invalid pricing plan"
      });
    }

    const transactionId = `SIM-${randomUUID()}`;

    if (mockOutcome && mockOutcome !== "success") {
      const paymentStatus = mockOutcome === "pending" ? "Pending" : "Failed";
      const result = await recordMockAttempt({
        userId,
        businessProfileId,
        plan: selectedPlan,
        paymentStatus,
        transactionId
      });

      if (!result.payment) {
        return res.status(result.status).json({
          success: false,
          message: result.message
        });
      }

      return res.status(paymentStatus === "Pending" ? 202 : 402).json({
        success: false,
        message: `Simulated payment ${mockOutcome}. The website has not been published.`,
        payment: result.payment
      });
    }

    const result = await publishWebsite({
      userId,
      businessProfileId,
      plan: selectedPlan,
      transactionId
    });

    if (!result.payment) {
      return res.status(result.status).json({
        success: false,
        message: result.message
      });
    }

    return res.status(201).json({
      success: true,
      message: "Simulated payment successful and website published",
      payment: result.payment,
      website: result.website
    });

  } catch (error) {
    console.error("Checkout error:", error.name, error.code);

    return res.status(500).json({
      success: false,
      message: "Unable to complete checkout"
    });
  }
};

const paidStatuses = ["paid", "Success"];

// Payment history for the billing page, including deleted websites
export const getPayments = async (req, res) => {
  try {
    const { userId } = req.user;

    const [payments, websites] = await Promise.all([
      OrderPayment.find({ userId })
        .sort({ createdAt: -1 })
        .lean(),

      BusinessProfile.find({ userId }).select("companyName").lean()
    ]);

    const names = new Map(
      websites.map((website) => [String(website._id), website.companyName])
    );

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments: payments.map((payment) => ({
        id: payment._id,
        websiteId: payment.businessProfileId,
        companyName: names.get(String(payment.businessProfileId)) ?? null,
        planName: payment.planName,
        amount: payment.amount,
        currency: "INR",
        transactionId: payment.transactionId,
        paymentStatus: payment.paymentStatus,
        ...paymentSource(payment.transactionId),
        createdAt: payment.createdAt
      }))
    });

  } catch (error) {
    console.error("Payment list error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve payments"
    });
  }
};

export const getWebsitePayment = async (req, res) => {
  try {
    const { businessProfileId } = req.params;
    const userId = req.user.userId;

    if (!mongoose.isObjectIdOrHexString(businessProfileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid business profile ID"
      });
    }

    const website = await BusinessProfile.exists({
      _id: businessProfileId,
      userId,
      isPaid: true
    });

    if (!website) {
      return res.status(404).json({
        success: false,
        message: "Paid website not found"
      });
    }

    const payment = await OrderPayment.findOne({
      businessProfileId,
      userId,
      paymentStatus: { $in: paidStatuses }
    })
      .sort({ createdAt: -1, _id: -1 })
      .select(
        "transactionId planName amount paymentStatus createdAt -_id"
      )
      .lean();

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment details not found"
      });
    }

    return res
      .set("Cache-Control", "no-store")
      .status(200)
      .json({
        success: true,
        payment: {
          ...payment,
          paymentStatus: payment.paymentStatus,
          currency: "INR",
          ...paymentSource(payment.transactionId)
        }
      });

  } catch (error) {
    console.error("Payment retrieval error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve payment details"
    });
  }
};

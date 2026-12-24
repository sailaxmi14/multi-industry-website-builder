
import mongoose from "mongoose";
import { randomBytes } from "crypto";

import BusinessProfile from "../models/BusinessProfile.js";
import OrderPayment from "../models/OrderPayment.js";
import { pricingPlans } from "../config/pricing.js";

// Generate a website slug with a random suffix
const generateSlug = (companyName) => {
  const baseSlug = companyName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "website";

  return `${baseSlug}-${randomBytes(6).toString("hex")}`;
};

// Generate a unique slug by checking MongoDB
const generateUniqueSlug = async (companyName, session) => {
  for (let attempt = 0; attempt < 10; attempt++) {
    const slug = generateSlug(companyName);

    const existingProfile = await BusinessProfile.exists({
      slug
    }).session(session);

    if (!existingProfile) {
      return slug;
    }
  }

  const error = new Error(
    "Unable to generate a unique website URL"
  );

  error.statusCode = 409;
  throw error;
};

// Create checkout
export const createCheckout = async (req, res) => {
  try {
    const { businessProfileId, planName } = req.body;

    // Validate required fields
    if (!businessProfileId || !planName) {
      return res.status(400).json({
        success: false,
        message: "Business profile ID and plan name are required"
      });
    }

    // Validate MongoDB ID
    if (!mongoose.isValidObjectId(businessProfileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid business profile ID"
      });
    }

    // Find selected plan from backend pricing configuration
    const selectedPlan = pricingPlans.find(
      (plan) => plan.name === planName
    );

    if (!selectedPlan) {
      return res.status(400).json({
        success: false,
        message: "Invalid pricing plan"
      });
    }

    // Verify profile ownership
    const profile = await BusinessProfile.findOne({
      _id: businessProfileId,
      userId: req.user.userId
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Business profile not found"
      });
    }

    // Create pending payment using backend-controlled price
    const payment = await OrderPayment.create({
      userId: req.user.userId,
      businessProfileId: profile._id,
      planName: selectedPlan.name,
      amount: selectedPlan.price,
      paymentStatus: "Pending"
    });

    return res.status(201).json({
      success: true,
      message: "Checkout created successfully",
      payment: {
        paymentId: payment._id,
        planName: payment.planName,
        amount: payment.amount,
        paymentStatus: payment.paymentStatus
      }
    });

  } catch (error) {
    console.error("Checkout error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create checkout"
    });
  }
};

// Simulate successful payment and publish website
export const simulatePaymentSuccess = async (req, res) => {
  // Validate payment ID
  if (!mongoose.isValidObjectId(req.params.paymentId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid payment ID"
    });
  }

  // Retry if a duplicate slug is created concurrently
  for (let attempt = 0; attempt < 5; attempt++) {
    const session = await mongoose.startSession();

    try {
      let result;

      await session.withTransaction(async () => {
        // Find payment belonging to logged-in user
        const payment = await OrderPayment.findOne({
          _id: req.params.paymentId,
          userId: req.user.userId
        }).session(session);

        if (!payment) {
          const error = new Error("Payment not found");
          error.statusCode = 404;
          throw error;
        }

        // Only pending payments can be completed
        if (payment.paymentStatus !== "Pending") {
          const error = new Error("Payment is not pending");
          error.statusCode = 409;
          throw error;
        }

        // Find the business profile belonging to the user
        const profile = await BusinessProfile.findOne({
          _id: payment.businessProfileId,
          userId: req.user.userId
        }).session(session);

        if (!profile) {
          const error = new Error("Business profile not found");
          error.statusCode = 404;
          throw error;
        }

        // Preserve existing slug during plan upgrades
        const slug = profile.slug ||
          await generateUniqueSlug(profile.companyName, session);

        // Update payment
        payment.paymentStatus = "Success";

        payment.transactionId =
          `MOCK-${randomBytes(8).toString("hex")}`;

        // Update business profile after successful payment
        profile.selectedPlan = payment.planName;
        profile.price = payment.amount;
        profile.slug = slug;
        profile.isPaid = true;
        profile.isPublished = true;

        await payment.save({ session });
        await profile.save({ session });

        result = {
          paymentId: payment._id,
          paymentStatus: payment.paymentStatus,
          planName: payment.planName,
          amount: payment.amount,
          websiteUrl: `/site/${profile.slug}`
        };
      });

      return res.status(200).json({
        success: true,
        message: "Mock payment successful. Website published!",
        result
      });

    } catch (error) {
      console.error("Mock payment error:", error.message);

      // Retry only for duplicate slug errors
      const isSlugDuplicate =
        error.code === 11000 &&
        (
          error.keyPattern?.slug ||
          error.keyValue?.slug
        );

      if (isSlugDuplicate && attempt < 4) {
        continue;
      }

      return res.status(error.statusCode || 500).json({
        success: false,
        message: isSlugDuplicate
          ? "Unable to generate a unique website URL. Please try again."
          : error.message || "Payment processing failed"
      });

    } finally {
      await session.endSession();
    }
  }
};

// Simulate failed payment
export const simulatePaymentFailure = async (req, res) => {
  try {
    // Validate payment ID
    if (!mongoose.isValidObjectId(req.params.paymentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment ID"
      });
    }

    // Update only pending payments belonging to logged-in user
    const payment = await OrderPayment.findOneAndUpdate(
      {
        _id: req.params.paymentId,
        userId: req.user.userId,
        paymentStatus: "Pending"
      },
      {
        $set: {
          paymentStatus: "Failed"
        }
      },
      {
        returnDocument: "after"
      }
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Pending payment not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Mock payment failed",
      paymentStatus: payment.paymentStatus
    });

  } catch (error) {
    console.error("Payment failure error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to process mock payment"
    });
  }
};
import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

import BusinessProfile from "../models/BusinessProfile.js";
import OrderPayment from "../models/OrderPayment.js";
import Template from "../models/Template.js";

import { pricingPlans } from "../config/pricing.js";
import { checkoutSchema } from "../validators/orderValidator.js";

import generateSlug from "../utils/generateSlug.js";

const MAX_SLUG_ATTEMPTS = 5;

// Simulated payment and website publishing
export const checkout = async (req, res) => {
  try {
    // Validate checkout request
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

    const { businessProfileId, planName } = validation.data;

    const userId = req.user.userId;

    // Retrieve pricing plan from backend configuration
    const selectedPlan = pricingPlans.find(
      (plan) => plan.name === planName
    );

    if (!selectedPlan) {
      return res.status(400).json({
        success: false,
        message: "Invalid pricing plan"
      });
    }

    // Generate unique simulated transaction ID
    const transactionId = `SIM-${randomUUID()}`;

    for (
      let attempt = 1;
      attempt <= MAX_SLUG_ATTEMPTS;
      attempt++
    ) {
      try {
        const result = await mongoose.connection.transaction(
          async (session) => {

            // Verify website ownership
            const website = await BusinessProfile.findOne({
              _id: businessProfileId,
              userId
            }).session(session);

            if (!website) {
              return {
                status: 404,
                body: {
                  success: false,
                  message: "Business profile not found"
                }
              };
            }

            // Prevent duplicate payments
            if (website.isPaid) {
              return {
                status: 409,
                body: {
                  success: false,
                  message: "Payment already completed"
                }
              };
            }

            // Verify selected template from MongoDB
            const template = await Template.exists({
              name: selectedPlan.name,
              price: selectedPlan.price,
              isActive: true
            }).session(session);

            if (!template) {
              return {
                status: 409,
                body: {
                  success: false,
                  message: "Selected template is unavailable"
                }
              };
            }

            // Generate unique website slug
            const slug = website.slug ||
              await generateSlug(website.companyName);

            // Update website payment and publication details
            website.selectedPlan = selectedPlan.name;
            website.price = selectedPlan.price;
            website.slug = slug;
            website.isPaid = true;
            website.isPublished = true;

            await website.save({ session });

            // Store payment details with template reference
            const order = new OrderPayment({
              userId,
              businessProfileId: website._id,
              templateId: template._id,
              planName: selectedPlan.name,
              amount: selectedPlan.price,
              paymentStatus: "Success",
              transactionId
            });

            await order.save({ session });

            // Generate public website URL
            const clientUrl = (
              process.env.CLIENT_URL ||
              "http://localhost:5173"
            ).replace(/\/+$/, "");

            return {
              status: 201,
              body: {
                success: true,
                message:
                  "Simulated payment successful and website published",

                payment: {
                  id: order._id,
                  transactionId: order.transactionId,
                  planName: order.planName,
                  amount: order.amount,
                  currency: "INR",
                  paymentStatus: order.paymentStatus,
                  simulated: true
                },

                website: {
                  id: website._id,
                  companyName: website.companyName,
                  slug: website.slug,
                  selectedPlan: website.selectedPlan,
                  isPaid: website.isPaid,
                  isPublished: website.isPublished,
                  publicUrl:
                    `${clientUrl}/site/${website.slug}`
                }
              }
            };
          }
        );

        return res.status(result.status).json(result.body);

      } catch (error) {

        // Handle duplicate website slug
        const duplicateSlug =
          error.code === 11000 &&
          (
            error.keyPattern?.slug === 1 ||
            error.keyValue?.slug !== undefined
          );

        // Retry slug generation
        if (
          duplicateSlug &&
          attempt < MAX_SLUG_ATTEMPTS
        ) {
          continue;
        }

        if (duplicateSlug) {
          return res.status(409).json({
            success: false,
            message:
              "Unable to generate a unique website URL. Please retry"
          });
        }

        throw error;
      }
    }

  } catch (error) {
    console.error(
      "Checkout error:",
      error.name,
      error.code
    );

    return res.status(500).json({
      success: false,
      message: "Unable to complete checkout"
    });
  }
};

// Retrieve payment receipt for an existing paid website
export const getWebsitePayment = async (req, res) => {
  try {
    const { businessProfileId } = req.params;

    const userId = req.user.userId;

    // Validate business profile ID
    if (!mongoose.isObjectIdOrHexString(businessProfileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid business profile ID"
      });
    }

    // Verify website ownership and payment status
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

    // Retrieve latest successful payment
    const payment = await OrderPayment.findOne({
      businessProfileId,
      userId,
      paymentStatus: "Success"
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

    // Return payment receipt
    return res
      .set("Cache-Control", "no-store")
      .status(200)
      .json({
        success: true,
        payment: {
          ...payment,
          currency: "INR",
          simulated: true
        }
      });

  } catch (error) {
    console.error(
      "Payment retrieval error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve payment details"
    });
  }
};
import { z } from "zod";
import { pricingPlans } from "../config/pricing.js";

const planNames = pricingPlans.map((plan) => plan.name);

export const checkoutSchema = z.strictObject({
  businessProfileId: z.string()
    .trim()
    .regex(/^[a-fA-F0-9]{24}$/, {
      message: "Invalid business profile ID"
    }),
  planName: z.enum(planNames, {
    error: "Please select a valid pricing plan"
  }),
  mockOutcome: z.enum(["success", "pending", "failed"]).optional()
});

// Sessions of real payments start with cs_live_ and are refused
export const confirmPaymentSchema = z.strictObject({
  sessionId: z.string()
    .regex(/^cs_test_[A-Za-z0-9]+$/, "Invalid payment session")
});
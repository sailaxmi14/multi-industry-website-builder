import { pricingPlans } from "../config/pricing.js";

export const getAllPricingPlans = (req, res) => {
  return res.status(200).json({
    success: true,
    count: pricingPlans.length,
    currency: "INR",
    plans: pricingPlans
  });
};

export const getPricingPlanByName = (req, res) => {
  const planName = req.params.planName
    .trim()
    .toLowerCase();

  const plan = pricingPlans.find(
    (item) => item.name.toLowerCase() === planName
  );

  if (!plan) {
    return res.status(404).json({
      success: false,
      message: "Pricing plan not found"
    });
  }

  return res.status(200).json({
    success: true,
    currency: "INR",
    plan
  });
};
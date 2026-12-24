import { pricingPlans } from "../config/pricing.js";

const planLevels = {
  Basic: 1,
  Standard: 2,
  Professional: 3,
  Premium: 4
};

export const getPlanFeatures = (planName) => {
  const validPlan = pricingPlans.some(
    (plan) => plan.name === planName
  );

  if (!validPlan || !Object.hasOwn(planLevels, planName)) {
    throw new Error("Invalid pricing plan");
  }

  const level = planLevels[planName];

  return {
    companyDetails: true,
    logo: true,
    tagline: true,
    aboutCompany: true,
    services: true,
    contactDetails: true,
    industryTheme: true,

    founderDetails: level >= 2,
    statistics: level >= 2,
    googleMaps: level >= 2,

    portfolio: level >= 3,
    gallery: level >= 3,
    reviews: level >= 3,

    enhancedHero: level >= 4,
    animations: level >= 4
  };
};
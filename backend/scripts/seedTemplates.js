import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import { pricingPlans } from "../config/pricing.js";
import Template from "../models/Template.js";

dotenv.config();

// Adds or updates the four price-tiered templates. Nothing is deleted.
const seedTemplates = async () => {
  try {
    await connectDB();

    for (const plan of pricingPlans) {
      await Template.findOneAndUpdate(
        { tierName: plan.name },
        {
          $set: {
            price: plan.price,
            includedFeatures: plan.features
          }
        },
        { upsert: true, returnDocument: "after", runValidators: true }
      );

      console.log(`${plan.name} template saved (₹${plan.price})`);
    }

    console.log("Four price-tiered templates seeded successfully!");
  } catch (error) {
    console.error("Template seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedTemplates();

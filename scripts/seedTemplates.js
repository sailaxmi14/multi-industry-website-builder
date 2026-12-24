import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Template from "../models/Template.js";
import { pricingPlans } from "../config/pricing.js";

dotenv.config();

const descriptions = {
  Basic:
    "A simple website for essential business information.",

  Standard:
    "A professional website with founder details, statistics and Google Maps.",

  Professional:
    "A business website with portfolio, image gallery and customer reviews.",

  Premium:
    "An advanced website with enhanced hero section and animations."
};

const oldTemplateNames = [
  "Healthcare Professional",
  "Modern IT Company",
  "Real Estate Premium",
  "Restaurant Classic"
];

const seedTemplates = async () => {
  try {
    await connectDB();

    if (
      !process.env.DB_NAME ||
      mongoose.connection.name !== process.env.DB_NAME
    ) {
      throw new Error("Unexpected database connection");
    }

    console.log(
      "Connected database:",
      mongoose.connection.name
    );

    if (pricingPlans.length !== 4) {
      throw new Error("Exactly four pricing plans are required");
    }

    // Prepare and validate all templates before saving
    const templates = pricingPlans.map((plan) => ({
      name: plan.name,
      price: plan.price,
      features: plan.features,
      description: descriptions[plan.name],
      isActive: true
    }));

    for (const template of templates) {
      await new Template(template).validate();
    }

    await Template.init();

    // Save all changes together
    const result = await mongoose.connection.transaction(
      async (session) => {
        // Deactivate previous industry-based templates
        const oldTemplates = await Template.updateMany(
          {
            name: { $in: oldTemplateNames },
            price: { $exists: false },
            isActive: { $ne: false }
          },
          {
            $set: { isActive: false }
          },
          { session }
        );

        // Insert or update pricing templates
        for (const template of templates) {
          await Template.findOneAndUpdate(
            {
              name: template.name
            },
            {
              $set: template
            },
            {
              upsert: true,
              returnDocument: "after",
              runValidators: true,
              session
            }
          );
        }

        const savedTemplates = await Template.find({
          isActive: true
        })
          .select("name price features isActive -_id")
          .sort({ price: 1 })
          .session(session)
          .lean();

        const validTemplates = templates.every((template) =>
          savedTemplates.some(
            (saved) =>
              saved.name === template.name &&
              saved.price === template.price
          )
        );

        if (savedTemplates.length !== 4 || !validTemplates) {
          throw new Error(
            "Unexpected active templates found. Changes rolled back."
          );
        }

        return {
          savedTemplates,
          deactivatedCount: oldTemplates.modifiedCount
        };
      }
    );

    console.log(
      "Previous templates deactivated:",
      result.deactivatedCount
    );

    console.log("\nSaved pricing templates:");

    console.table(
      result.savedTemplates.map((template) => ({
        Template: template.name,
        Price: template.price,
        Features: template.features.length,
        Active: template.isActive
      }))
    );

    console.log(
      "Total active templates:",
      result.savedTemplates.length
    );

    console.log(
      "Four pricing templates seeded successfully!"
    );

  } catch (error) {
    console.error(
      "Template seeding failed:",
      error.message
    );

    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

seedTemplates();
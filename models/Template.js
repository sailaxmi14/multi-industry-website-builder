import mongoose from "mongoose";
import { pricingPlans } from "../config/pricing.js";

const templateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      enum: pricingPlans.map((plan) => plan.name)
    },

    price: {
      type: Number,
      required: true,
      enum: pricingPlans.map((plan) => plan.price)
    },

    features: {
      type: [String],
      required: true,
      validate: {
        validator: function (features) {
          return features.length > 0;
        },
        message: "At least one feature is required"
      }
    },

    description: {
      type: String,
      trim: true,
      default: ""
    },

    previewImage: {
      type: String,
      trim: true,
      default: ""
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate pricing templates
templateSchema.index(
  { name: 1 },
  {
    unique: true,
    partialFilterExpression: {
      price: { $exists: true }
    }
  }
);

// Verify that the price matches the selected template
templateSchema.pre("validate", function () {
  const selectedPlan = pricingPlans.find(
    (plan) => plan.name === this.name
  );

  if (selectedPlan && this.price !== selectedPlan.price) {
    this.invalidate(
      "price",
      "Price does not match the selected template"
    );
  }
});

const Template = mongoose.model(
  "Template",
  templateSchema
);

export default Template;
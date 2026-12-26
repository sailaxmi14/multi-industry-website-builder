import mongoose from "mongoose";

const industryThemeSchema = new mongoose.Schema(
  {
    industryName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      enum: [
        "Healthcare",
        "IT & Software",
        "Real Estate",
        "Restaurant"
      ]
    },

    primaryColor: {
      type: String,
      required: true,
      trim: true
    },

    secondaryColor: {
      type: String,
      required: true,
      trim: true
    },

    accentColor: {
      type: String,
      required: true,
      trim: true
    },

    bannerImageUrl: {
      type: String,
      required: true,
      trim: true
    },

    fontFamily: {
      type: String,
      default: "Arial",
      trim: true
    },

    icons: {
      type: [String],
      default: []
    },

    layout: {
      type: String,
      default: "default",
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const IndustryTheme = mongoose.model(
  "IndustryTheme",
  industryThemeSchema
);

export default IndustryTheme;
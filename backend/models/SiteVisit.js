import mongoose from "mongoose";

export const DEVICES = ["phone", "tablet", "desktop"];

// Retained for cleanup of legacy visit totals when a website is deleted.
const siteVisitSchema = new mongoose.Schema(
  {
    // "<website id>:<YYYY-MM-DD>", so two visits at the same moment can
    // never create two records for the same day.
    _id: String,

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    businessProfileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BusinessProfile",
      required: true
    },

    day: {
      type: String,
      required: true
    },

    phone: { type: Number, default: 0 },
    tablet: { type: Number, default: 0 },
    desktop: { type: Number, default: 0 }
  },
  {
    versionKey: false,

    autoCreate: false,
    autoIndex: false
  }
);

siteVisitSchema.index({ userId: 1, day: 1 });
siteVisitSchema.index({ businessProfileId: 1 });

const SiteVisit = mongoose.model("SiteVisit", siteVisitSchema);

export default SiteVisit;

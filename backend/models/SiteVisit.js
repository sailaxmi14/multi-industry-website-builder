import mongoose from "mongoose";

export const DEVICES = ["phone", "tablet", "desktop"];


const siteVisitSchema = new mongoose.Schema(
  {
  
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

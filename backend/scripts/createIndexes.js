import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import BusinessProfile from "../models/BusinessProfile.js";
import SiteVisit from "../models/SiteVisit.js";

// Creates website draft and legacy visit cleanup indexes.
try {
  await connectDB();

  for (const model of [BusinessProfile, SiteVisit]) {
    await model.createIndexes();
    console.log(`${model.collection.name}: indexes ready`);
  }
} catch (error) {
  console.error("Creating indexes failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

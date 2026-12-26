
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const SOURCE_DB = "test";
const DEST_DB = "MultiIndustryWebsiteBuilderDB";

const targetEmails = [
  "madhuri@gmail.com",
  "madhuri1@gmail.com"
];

const main = async () => {
  let source;
  let destination;

  try {
    source = await mongoose.createConnection(
      process.env.MONGO_URI,
      { dbName: SOURCE_DB }
    ).asPromise();

    destination = await mongoose.createConnection(
      process.env.MONGO_URI,
      { dbName: DEST_DB }
    ).asPromise();

    console.log("Source:", source.name);
    console.log("Destination:", destination.name);

    // Read the two selected users.
    const sourceUsers = await source.collection("users")
      .find({ email: { $in: targetEmails } }).toArray();

    const sourceUserIds = sourceUsers.map(user => user._id);

    // Find their business profiles.
    const sourceProfiles = await source.collection("businessprofiles")
      .find({ userId: { $in: sourceUserIds } }).toArray();

    const profileIds = sourceProfiles.map(profile => profile._id);

    // Find payments belonging to those profiles.
    const sourcePayments = await source.collection("orderpayments")
      .find({
        userId: { $in: sourceUserIds },
        businessProfileId: { $in: profileIds }
      }).toArray();

    const sourceTemplates = await source.collection("templates")
      .find({}).toArray();

    // Check for existing destination emails.
    const existingUsers = await destination.collection("users")
      .find({ email: { $in: targetEmails } }).toArray();

    // Check for existing slugs.
    const slugs = sourceProfiles
      .map(profile => profile.slug)
      .filter(Boolean);

    const existingSlugs = await destination.collection("businessprofiles")
      .find({ slug: { $in: slugs } }).toArray();

    // Check payment transaction ID conflicts.
    const transactionIds = sourcePayments
      .map(payment => payment.transactionId)
      .filter(Boolean);

    const existingTransactions = await destination.collection("orderpayments")
      .find({ transactionId: { $in: transactionIds } }).toArray();

    // Check template name conflicts.
    const templateNames = sourceTemplates.map(template => template.name);

    const existingTemplates = await destination.collection("templates")
      .find({ name: { $in: templateNames } }).toArray();

    console.log("\n========== DRY RUN REPORT ==========");

    console.log("\nSource records selected:");
    console.log("Users:", sourceUsers.length);
    console.log("Business profiles:", sourceProfiles.length);
    console.log("Payments:", sourcePayments.length);
    console.log("Templates:", sourceTemplates.length);

    console.log("\nSelected user emails:");
    sourceUsers.forEach(user => console.log("-", user.email));

    console.log("\nSelected business profiles:");
    sourceProfiles.forEach(profile => {
      console.log({
        companyName: profile.companyName,
        slug: profile.slug
      });
    });

    console.log("\nDestination conflicts:");
    console.log("Existing emails:", existingUsers.length);
    console.log("Existing slugs:", existingSlugs.length);
    console.log("Existing transaction IDs:", existingTransactions.length);
    console.log("Existing template names:", existingTemplates.length);

    const allExpected =
      sourceUsers.length === 2 &&
      sourceProfiles.length === 2 &&
      sourcePayments.length === 5 &&
      sourceTemplates.length === 4;

    const noConflicts =
      existingUsers.length === 0 &&
      existingSlugs.length === 0 &&
      existingTransactions.length === 0 &&
      existingTemplates.length === 0;

    console.log("\nDry-run result:",
      allExpected && noConflicts
        ? "READY FOR MIGRATION REVIEW"
        : "PLEASE REVIEW THE COUNTS OR CONFLICTS"
    );

  } catch (error) {
    console.error("Dry run failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (source) await source.close();
    if (destination) await destination.close();
  }
};

main();

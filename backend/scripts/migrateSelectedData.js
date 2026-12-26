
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
  let session;

  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env");
    }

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

    // Read source users.
    const sourceUsers = await source.collection("users")
      .find({ email: { $in: targetEmails } }).toArray();

    if (sourceUsers.length !== 2) {
      throw new Error("Expected exactly 2 source users.");
    }

    const sourceUserIds = sourceUsers.map(user => user._id);

    // Read their business profiles.
    const sourceProfiles = await source.collection("businessprofiles")
      .find({ userId: { $in: sourceUserIds } }).toArray();

    if (sourceProfiles.length !== 2) {
      throw new Error("Expected exactly 2 business profiles.");
    }

    const sourceProfileIds = sourceProfiles.map(profile => profile._id);

    // Read their payment records.
    const sourcePayments = await source.collection("orderpayments")
      .find({
        userId: { $in: sourceUserIds },
        businessProfileId: { $in: sourceProfileIds }
      }).toArray();

    if (sourcePayments.length !== 5) {
      throw new Error("Expected exactly 5 payment records.");
    }

    // Read templates.
    const sourceTemplates = await source.collection("templates")
      .find({}).toArray();

    if (sourceTemplates.length !== 4) {
      throw new Error("Expected exactly 4 templates.");
    }

    // Create new IDs and relationship mappings.
    const userIdMap = new Map();

    for (const user of sourceUsers) {
      userIdMap.set(
        user._id.toString(),
        new mongoose.Types.ObjectId()
      );
    }

    const profileIdMap = new Map();

    for (const profile of sourceProfiles) {
      profileIdMap.set(
        profile._id.toString(),
        new mongoose.Types.ObjectId()
      );
    }

    // Prepare users.
    const usersToInsert = sourceUsers.map(user => ({
      ...user,
      _id: userIdMap.get(user._id.toString())
    }));

    // Prepare profiles with new user references.
    const profilesToInsert = sourceProfiles.map(profile => {
      const newUserId = userIdMap.get(profile.userId.toString());

      if (!newUserId) {
        throw new Error("Could not map a profile owner.");
      }

      return {
        ...profile,
        _id: profileIdMap.get(profile._id.toString()),
        userId: newUserId
      };
    });

    // Prepare payments with new user and profile references.
    const paymentsToInsert = sourcePayments.map(payment => {
      const newUserId = userIdMap.get(payment.userId.toString());
      const newProfileId = profileIdMap.get(
        payment.businessProfileId.toString()
      );

      if (!newUserId || !newProfileId) {
        throw new Error("Could not map a payment reference.");
      }

      return {
        ...payment,
        _id: new mongoose.Types.ObjectId(),
        userId: newUserId,
        businessProfileId: newProfileId
      };
    });

    // Give imported templates new IDs.
    const templatesToInsert = sourceTemplates.map(template => ({
      ...template,
      _id: new mongoose.Types.ObjectId()
    }));

    // Start destination transaction.
    session = destination.client.startSession();

    await session.withTransaction(async () => {
      const destUsers = destination.collection("users");
      const destProfiles = destination.collection("businessprofiles");
      const destPayments = destination.collection("orderpayments");
      const destTemplates = destination.collection("templates");

      // Recheck destination conflicts immediately before insertion.
      const existingUsers = await destUsers.countDocuments({
        email: { $in: targetEmails }
      }, { session });

      const slugs = profilesToInsert
        .map(profile => profile.slug)
        .filter(Boolean);

      const existingSlugs = await destProfiles.countDocuments({
        slug: { $in: slugs }
      }, { session });

      const transactionIds = paymentsToInsert
        .map(payment => payment.transactionId)
        .filter(Boolean);

      const existingTransactions = transactionIds.length
        ? await destPayments.countDocuments({
            transactionId: { $in: transactionIds }
          }, { session })
        : 0;

      const templateNames = templatesToInsert.map(
        template => template.name
      );

      const existingTemplates = await destTemplates.countDocuments({
        name: { $in: templateNames }
      }, { session });

      if (
        existingUsers ||
        existingSlugs ||
        existingTransactions ||
        existingTemplates
      ) {
        throw new Error(
          "Destination conflict detected. No migration performed."
        );
      }

      await destUsers.insertMany(usersToInsert, { session });
      await destProfiles.insertMany(profilesToInsert, { session });
      await destPayments.insertMany(paymentsToInsert, { session });
      await destTemplates.insertMany(templatesToInsert, { session });
    });

    console.log("\n========== MIGRATION SUCCESSFUL ==========");
    console.log("Users imported:", usersToInsert.length);
    console.log("Business profiles imported:", profilesToInsert.length);
    console.log("Payments imported:", paymentsToInsert.length);
    console.log("Templates imported:", templatesToInsert.length);
    console.log("Existing destination records were preserved.");

  } catch (error) {
    console.error("\nMigration failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (session) await session.endSession();
    if (source) await source.close();
    if (destination) await destination.close();
  }
};

main();

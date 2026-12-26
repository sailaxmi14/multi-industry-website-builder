
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const main = async () => {
  let db;

  try {
    db = await mongoose.createConnection(
      process.env.MONGO_URI,
      { dbName: "MultiIndustryWebsiteBuilderDB" }
    ).asPromise();

    console.log("Connected database:", db.name);

    const users = db.collection("users");
    const profiles = db.collection("businessprofiles");
    const payments = db.collection("orderpayments");
    const templates = db.collection("templates");
    const themes = db.collection("industrythemes");

    console.log("\n========== COLLECTION COUNTS ==========");
    console.log("Users:", await users.countDocuments());
    console.log("Business profiles:", await profiles.countDocuments());
    console.log("Payments:", await payments.countDocuments());
    console.log("Templates:", await templates.countDocuments());
    console.log("Industry themes:", await themes.countDocuments());

    console.log("\n========== IMPORTED USERS ==========");
    const importedUsers = await users.find({
      email: {
        $in: ["madhuri@gmail.com", "madhuri1@gmail.com"]
      }
    }).toArray();

    for (const user of importedUsers) {
      const profile = await profiles.findOne({ userId: user._id });

      const paymentCount = await payments.countDocuments({
        userId: user._id
      });

      console.log({
        email: user.email,
        profileFound: Boolean(profile),
        companyName: profile?.companyName,
        paymentCount
      });
    }

    console.log("\n========== PAYMENT STATUS SUMMARY ==========");
    const summary = await payments.aggregate([
      {
        $group: {
          _id: "$paymentStatus",
          count: { $sum: 1 }
        }
      }
    ]).toArray();

    console.log(summary);

    console.log("\n========== REFERENCE CHECK ==========");
    const allPayments = await payments.find({}).toArray();
    let invalidReferences = 0;

    for (const payment of allPayments) {
      const user = await users.findOne({ _id: payment.userId });
      const profile = await profiles.findOne({
        _id: payment.businessProfileId
      });

      if (!user || !profile) {
        invalidReferences++;
      }
    }

    console.log("Payments with missing user/profile:", invalidReferences);

    console.log("\nVerification completed.");
  } catch (error) {
    console.error("Verification failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (db) await db.close();
  }
};

main();

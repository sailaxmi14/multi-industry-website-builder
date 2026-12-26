
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const inspectPayments = async () => {
  let connection;

  try {
    connection = await mongoose.createConnection(
      process.env.MONGO_URI,
      { dbName: "MultiIndustryWebsiteBuilderDB" }
    ).asPromise();

    console.log("Connected database:", connection.name);

    const payments = await connection.db
      .collection("orderpayments")
      .find({})
      .project({
        userId: 1,
        businessProfileId: 1,
        planName: 1,
        amount: 1,
        paymentStatus: 1,
        transactionId: 1
      })
      .toArray();

    console.log("\nTotal payments:", payments.length);

    for (const payment of payments) {
      console.log({
        paymentId: payment._id.toString(),
        userId: payment.userId?.toString(),
        businessProfileId: payment.businessProfileId?.toString(),
        planName: payment.planName,
        amount: payment.amount,
        paymentStatus: payment.paymentStatus,
        transactionId: payment.transactionId
      });
    }

  } catch (error) {
    console.error("Inspection failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (connection) {
      await connection.close();
    }
  }
};

inspectPayments();

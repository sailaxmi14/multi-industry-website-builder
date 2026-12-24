import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const inspectTemplates = async () => {
  try {
    const connection = await mongoose.createConnection(
      process.env.MONGO_URI,
      { dbName: "test" }
    ).asPromise();

    console.log("Connected database:", connection.name);

    const templates = await connection
      .collection("templates")
      .find({})
      .toArray();

    console.log("Destination templates:", templates.length);

    templates.forEach((template) => {
      console.log({
        name: template.name,
        industry: template.industry
      });
    });

    await connection.close();
  } catch (error) {
    console.error("Inspection failed:", error.message);
    process.exitCode = 1;
  }
};

inspectTemplates();
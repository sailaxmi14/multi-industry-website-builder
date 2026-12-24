import mongoose from "mongoose";

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MongoDB connection URL is missing");
  }

  if (!process.env.DB_NAME) {
    throw new Error("Database name is missing");
  }

  await mongoose.connect(process.env.MONGO_URI, {
    dbName: process.env.DB_NAME,
    serverSelectionTimeoutMS: 10000
  });

  console.log("MongoDB connected successfully");
  console.log("Database:", mongoose.connection.name);
};

export default connectDB;
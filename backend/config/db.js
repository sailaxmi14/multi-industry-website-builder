import dns from "node:dns";
import mongoose from "mongoose";

const connect = () =>
  mongoose.connect(process.env.MONGO_URI, {
    dbName: process.env.DB_NAME,
    serverSelectionTimeoutMS: 10000
  });

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MongoDB connection URL is missing");
  }

  if (!process.env.DB_NAME) {
    throw new Error("Database name is missing");
  }

  try {
    await connect();
  } catch (error) {
    // Some Node.js versions on Windows lose the computer's DNS servers, so
    // mongodb+srv addresses cannot be looked up. Retry with public DNS.
    if (error.syscall !== "querySrv" || error.code !== "ECONNREFUSED") {
      throw error;
    }

    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    await connect();
  }

  console.log("MongoDB connected successfully");
  console.log("Database:", mongoose.connection.name);
};

export default connectDB;

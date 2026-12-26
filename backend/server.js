import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`http://localhost:${PORT}`);
    });

    server.on("error", (error) => {
      console.error("Server error:", error.code);
      process.exit(1);
    });

  } catch (error) {
    console.error("MongoDB connection failed:", error.name, error.code ?? "");
    process.exit(1);
  }
};

startServer();
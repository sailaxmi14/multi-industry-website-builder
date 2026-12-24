import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./routes/authRoutes.js";
import websiteRoutes from "./routes/websiteRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import themeRoutes from "./routes/themeRoutes.js";
import pricingRoutes from "./routes/pricingRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";

import {
  registerLimiter,
  loginLimiter,
  uploadLimiter,
  checkoutLimiter
} from "./middleware/rateLimitMiddleware.js";

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.post("/api/auth/register", registerLimiter);
app.post("/api/auth/login", loginLimiter);
app.post("/api/upload", uploadLimiter);
app.post("/api/orders/checkout", checkoutLimiter);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Multi-Industry Website Builder API"
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running successfully"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/website", websiteRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/themes", themeRoutes);
app.use("/api/pricing", pricingRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/public", publicRoutes);

export default app;
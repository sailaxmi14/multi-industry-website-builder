import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./routes/authRoutes.js";
import businessProfileRoutes from "./routes/businessProfileRoutes.js";
import websiteRoutes from "./routes/websiteRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import themeRoutes from "./routes/themeRoutes.js";
import pricingRoutes from "./routes/pricingRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";

import { handleStripeWebhook } from "./controllers/stripeController.js";
import getClientUrl from "./utils/clientUrl.js";

import {
  registerLimiter,
  loginLimiter,
  uploadLimiter,
  checkoutLimiter,
  confirmPaymentLimiter,
  passwordLimiter
} from "./middleware/rateLimitMiddleware.js";

const app = express();

// Render/Railway sit behind one proxy. Without this, every visitor shares
// the proxy's IP address and the rate limits lock everyone out together.
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(helmet());

app.use(cors({ origin: getClientUrl() }));

app.post("/api/auth/register", registerLimiter);
app.post("/api/auth/login", loginLimiter);
app.post("/api/upload", uploadLimiter);
app.post("/api/orders/checkout", checkoutLimiter);
app.post("/api/orders/stripe/session", checkoutLimiter);
app.post("/api/orders/stripe/confirm", confirmPaymentLimiter);
app.put("/api/auth/password", passwordLimiter);

// Stripe signs the exact bytes it sends, so this body must not be parsed.
app.post(
  "/api/orders/stripe/webhook",
  express.raw({ type: "application/json" }),
  handleStripeWebhook
);

// Large enough for a full profile (30 services, 30 projects, 50 reviews).
app.use(express.json({ limit: "1mb" }));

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
app.use("/api/business-profiles", businessProfileRoutes);
app.use("/api/website", websiteRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/themes", themeRoutes);
app.use("/api/pricing", pricingRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/public", publicRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Malformed or oversized request bodies are reported as JSON, not HTML.
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status >= 400 && error.status < 500
    ? error.status
    : 500;

  if (status === 500) {
    console.error("Unhandled error:", error.name);
  }

  return res.status(status).json({
    success: false,
    message: status === 413
      ? "Request is too large"
      : status === 500
        ? "Internal server error"
        : "Invalid request"
  });
});

export default app;
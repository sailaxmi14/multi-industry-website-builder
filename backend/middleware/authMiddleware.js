import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token is missing"
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Authentication configuration error"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      { algorithms: ["HS256"] }
    );

    if (
      typeof decoded.userId !== "string" ||
      !decoded.userId ||
      (decoded.tokenVersion !== undefined &&
        (!Number.isSafeInteger(decoded.tokenVersion) || decoded.tokenVersion < 0))
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid token"
      });
    }

    const tokenVersion = decoded.tokenVersion ?? 0;
    const versionMatches = [{ tokenVersion }];

    // Users created before token versions were added have no stored field yet.
    if (tokenVersion === 0) {
      versionMatches.push({ tokenVersion: { $exists: false } });
    }

    const activeUser = await User.exists({
      _id: decoded.userId,
      $or: versionMatches
    });

    if (!activeUser) {
      return res.status(401).json({
        success: false,
        message: "Session expired. Please log in again."
      });
    }

    req.user = { userId: decoded.userId };
    return next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired"
      });
    }

    if (error.name === "JsonWebTokenError" || error.name === "NotBeforeError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token"
      });
    }

    console.error("Authentication lookup error:", error.name);
    return res.status(503).json({
      success: false,
      message: "Authentication service unavailable"
    });
  }
};
import { rateLimit } from "express-rate-limit";

const windowMs = 15 * 60 * 1000;

const createLimiter = (
  limit,
  message,
  skipSuccessfulRequests = false
) => {
  return rateLimit({
    windowMs,
    limit,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    skipSuccessfulRequests,

    handler: (req, res) => {
      return res.status(429).json({
        success: false,
        message
      });
    }
  });
};

export const registerLimiter = createLimiter(
  10,
  "Too many registration attempts. Please try again later."
);

export const loginLimiter = createLimiter(
  15,
  "Too many failed login attempts. Please try again later.",
  true
);

export const uploadLimiter = createLimiter(
  30,
  "Too many image upload requests. Please try again later."
);

export const checkoutLimiter = createLimiter(
  10,
  "Too many checkout attempts. Please try again later."
);
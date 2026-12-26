import { rateLimit } from "express-rate-limit";

const windowMs = 15 * 60 * 1000;

const createLimiter = (
  limit,
  message,
  options = {}
) => {
  return rateLimit({
    windowMs,
    limit,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    ...options,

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
  { skipSuccessfulRequests: true }
);

export const uploadLimiter = createLimiter(
  30,
  "Too many image upload requests. Please try again later."
);

export const checkoutLimiter = createLimiter(
  10,
  "Too many checkout attempts. Please try again later."
);

// Higher than checkout, because refreshing the page confirms again
export const confirmPaymentLimiter = createLimiter(
  30,
  "Too many payment checks. Please try again later."
);

// A successful change does not count towards the limit
export const passwordLimiter = createLimiter(
  10,
  "Too many password attempts. Please try again later.",
  { skipSuccessfulRequests: true }
);
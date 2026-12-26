import jwt from "jsonwebtoken";

const generateToken = (userId, tokenVersion = 0) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
  }

  if (!userId) {
    throw new Error("User ID is required");
  }

  if (!Number.isSafeInteger(tokenVersion) || tokenVersion < 0) {
    throw new Error("Token version must be a non-negative integer");
  }

  return jwt.sign(
    {
      userId: userId.toString(),
      tokenVersion
    },
    process.env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    }
  );
};

export default generateToken;
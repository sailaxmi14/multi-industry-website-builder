import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
  }

  if (!userId) {
    throw new Error("User ID is required");
  }

  const token = jwt.sign(
    {
      userId: userId.toString()
    },
    process.env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    }
  );

  return token;
};

export default generateToken;
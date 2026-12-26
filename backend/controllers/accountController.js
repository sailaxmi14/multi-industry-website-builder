import bcrypt from "bcryptjs";

import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import {
  passwordSchema,
  profileSchema
} from "../validators/authValidator.js";
import sendValidationError from "../utils/sendValidationError.js";

const toResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt
});

const handleError = (res, error) => {
  console.error("Account controller error:", error.name);

  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

const notFound = (res) =>
  res.status(404).json({
    success: false,
    message: "Account not found"
  });

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .select("name email createdAt");

    if (!user) return notFound(res);

    return res.status(200).json({
      success: true,
      user: toResponse(user)
    });

  } catch (error) {
    return handleError(res, error);
  }
};

export const updateProfile = async (req, res) => {
  try {
    const validation = profileSchema.safeParse(req.body);

    if (!validation.success) {
      return sendValidationError(res, validation.error);
    }

    const user = await User.findById(req.user.userId)
      .select("name email createdAt");

    if (!user) return notFound(res);

    user.name = validation.data.name;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Your name was updated",
      user: toResponse(user)
    });

  } catch (error) {
    return handleError(res, error);
  }
};

export const changePassword = async (req, res) => {
  try {
    const validation = passwordSchema.safeParse(req.body);

    if (!validation.success) {
      return sendValidationError(res, validation.error);
    }

    const { currentPassword, newPassword } = validation.data;

    const user = await User.findById(req.user.userId).select("password tokenVersion");

    if (!user) return notFound(res);

    // 400, not 401: the login itself is still valid.
    if (!(await bcrypt.compare(currentPassword, user.password))) {
      return res.status(400).json({
        success: false,
        message: "Your current password is not correct"
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    user.tokenVersion = (user.tokenVersion ?? 0) + 1;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Your password was changed",
      token: generateToken(user._id, user.tokenVersion)
    });

  } catch (error) {
    return handleError(res, error);
  }
};

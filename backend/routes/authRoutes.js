import express from "express";

import {
  registerUser,
  loginUser
} from "../controllers/authController.js";

import {
  changePassword,
  getProfile,
  updateProfile
} from "../controllers/accountController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authenticated user",
    userId: req.user.userId
  });
});

// Account settings
router.get("/profile", protect, getProfile);

router.patch("/profile", protect, updateProfile);

router.put("/password", protect, changePassword);

export default router;
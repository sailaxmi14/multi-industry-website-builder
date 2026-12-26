import { z } from "zod";

const fullName = z.string()
  .trim()
  .min(2, "Name must contain at least 2 characters")
  .max(100, "Name cannot exceed 100 characters");

const newPassword = z.string()
  .min(8, "Password must contain at least 8 characters")
  .refine(
    (password) => Buffer.byteLength(password, "utf8") <= 72,
    "Password cannot exceed 72 bytes"
  );

export const registerSchema = z.object({
  name: fullName,

  email: z.string()
    .trim()
    .toLowerCase()
    .max(254)
    .email("Invalid email address"),

  password: newPassword
});

export const loginSchema = z.object({
  email: z.string()
    .trim()
    .toLowerCase()
    .email("Invalid email address"),

  password: z.string()
    .min(1, "Password is required")
});

export const profileSchema = z.strictObject({
  name: fullName
});

export const passwordSchema = z.strictObject({
  currentPassword: z.string()
    .min(1, "Enter your current password"),

  newPassword
}).refine((data) => data.newPassword !== data.currentPassword, {
  path: ["newPassword"],
  message: "Choose a password you are not using now"
});

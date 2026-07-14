import { z } from "zod";
import { ROLES } from "../constants/roles.js";

/**
 * ==========================================================
 * Register Validation Schema
 * ==========================================================
 */

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Full Name must be at least 3 characters")
    .max(100, "Full Name cannot exceed 100 characters"),

  email: z
    .string()
    .trim()
    .email("Invalid Email Address")
    .toLowerCase(),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(30, "Password cannot exceed 30 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
      "Password must contain at least one special character"
    ),

  role: z
    .enum(Object.values(ROLES))
    .optional(),

  membershipId: z
    .string()
    .trim()
    .optional(),

  employeeId: z
    .string()
    .trim()
    .optional(),

  phone: z
    .string()
    .trim()
    .optional(),
});

/**
 * ==========================================================
 * Login Validation Schema
 * ==========================================================
 */

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Invalid Email Address")
    .toLowerCase(),

  password: z
    .string()
    .min(1, "Password is required"),
});

/**
 * ==========================================================
 * Refresh Token Validation Schema
 * ==========================================================
 */

export const refreshTokenSchema = z.object({
  refreshToken: z
    .string()
    .min(1, "Refresh Token is required"),
});

/**
 * ==========================================================
 * Change Password Validation Schema
 * ==========================================================
 */

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, "Current Password is required"),

  newPassword: z
    .string()
    .min(8, "New Password must be at least 8 characters")
    .max(30, "New Password cannot exceed 30 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
      "Password must contain at least one special character"
    ),
});

/**
 * ==========================================================
 * Forgot Password Validation Schema
 * ==========================================================
 */

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Invalid Email Address")
    .toLowerCase(),
});

/**
 * ==========================================================
 * Reset Password Validation Schema
 * ==========================================================
 */

export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(30, "Password cannot exceed 30 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
      "Password must contain at least one special character"
    ),
});
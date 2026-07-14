import express from "express";

import {
  register,
  login,
  refreshAccessToken,
  logout,
  getCurrentUser,
  changePassword,
} from "../controllers/auth.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
  authRateLimiter,
  passwordResetRateLimiter,
} from "../middleware/rateLimiter.middleware.js";

import {
  registerSchema,
  loginSchema,
  changePasswordSchema,
} from "../validations/auth.validation.js";

/**
 * ==========================================================
 * Express Router
 * ==========================================================
 */

const router = express.Router();

/**
 * ==========================================================
 * Public Routes
 * ==========================================================
 */

/**
 * Register User
 * POST /api/v1/auth/register
 */
router.post(
  "/register",
  authRateLimiter,
  validate(registerSchema),
  register
);

/**
 * Login User
 * POST /api/v1/auth/login
 */
router.post(
  "/login",
  authRateLimiter,
  validate(loginSchema),
  login
);

/**
 * Refresh Access Token
 * POST /api/v1/auth/refresh-token
 */
router.post(
  "/refresh-token",
  refreshAccessToken
);

/**
 * ==========================================================
 * Protected Routes
 * ==========================================================
 */

/**
 * Logout User
 * POST /api/v1/auth/logout
 */
router.post(
  "/logout",
  authenticate,
  logout
);

/**
 * Get Logged In User
 * GET /api/v1/auth/me
 */
router.get(
  "/me",
  authenticate,
  getCurrentUser
);

/**
 * Change Password
 * PATCH /api/v1/auth/change-password
 */
router.patch(
  "/change-password",
  authenticate,
  validate(changePasswordSchema),
  changePassword
);

/**
 * ==========================================================
 * Export Router
 * ==========================================================
 */

export default router;

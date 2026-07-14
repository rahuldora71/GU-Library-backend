import express from "express";

import {
  getAllUsers,
  getUserById,
  getProfile,
  updateProfile,
  updateUserStatus,
  deleteUser,
} from "../controllers/user.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

import { ROLES } from "../constants/roles.js";

/**
 * ==========================================================
 * Express Router
 * ==========================================================
 */

const router = express.Router();

/**
 * ==========================================================
 * All Routes Require Authentication
 * ==========================================================
 */

router.use(authenticate);

/**
 * ==========================================================
 * Get Logged-in User Profile
 * ==========================================================
 * GET /api/v1/users/profile
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * STUDENT
 * ==========================================================
 */

router.get(
  "/profile",
  getProfile
);

/**
 * ==========================================================
 * Update Logged-in User Profile
 * ==========================================================
 * PATCH /api/v1/users/profile
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * STUDENT
 * ==========================================================
 */

router.patch(
  "/profile",
  updateProfile
);

/**
 * ==========================================================
 * Get All Users
 * ==========================================================
 * GET /api/v1/users
 *
 * Access:
 * ADMIN
 * ==========================================================
 */

router.get(
  "/",
  authorize(ROLES.ADMIN),
  getAllUsers
);

/**
 * ==========================================================
 * Get User By User ID
 * ==========================================================
 * GET /api/v1/users/:id
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.get(
  "/:id",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  getUserById
);

/**
 * ==========================================================
 * Activate / Deactivate User
 * ==========================================================
 * PATCH /api/v1/users/:id/status
 *
 * Access:
 * ADMIN
 * ==========================================================
 */

router.patch(
  "/:id/status",
  authorize(ROLES.ADMIN),
  updateUserStatus
);

/**
 * ==========================================================
 * Delete User
 * ==========================================================
 * DELETE /api/v1/users/:id
 *
 * Access:
 * ADMIN
 * ==========================================================
 */

router.delete(
  "/:id",
  authorize(ROLES.ADMIN),
  deleteUser
);

/**
 * ==========================================================
 * Export Router
 * ==========================================================
 */

export default router;

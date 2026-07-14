import express from "express";

import {
  createFine,
  getAllFines,
  getFineById,
  getMemberFines,
  getUnpaidFines,
  getPaidFines,
  payFine,
  deleteFine,
} from "../controllers/fine.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import validate from "../middleware/validate.middleware.js";

import { ROLES } from "../constants/roles.js";

import {
  createFineSchema,
  payFineSchema,
} from "../validations/fine.validation.js";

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
 * Create Fine
 * ==========================================================
 * POST /api/v1/fines
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.post(
  "/",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  validate(createFineSchema),
  createFine
);

/**
 * ==========================================================
 * Get All Fines
 * ==========================================================
 * GET /api/v1/fines
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.get(
  "/",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  getAllFines
);

/**
 * ==========================================================
 * Get Unpaid Fines
 * ==========================================================
 * GET /api/v1/fines/unpaid
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.get(
  "/unpaid",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  getUnpaidFines
);

/**
 * ==========================================================
 * Get Paid Fines
 * ==========================================================
 * GET /api/v1/fines/paid
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.get(
  "/paid",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  getPaidFines
);

/**
 * ==========================================================
 * Get Member Fines
 * ==========================================================
 * GET /api/v1/fines/member/:memberId
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * STUDENT (Own Fines - Controller Validation)
 * ==========================================================
 */

router.get(
  "/member/:memberId",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN,
    ROLES.STUDENT
  ),
  getMemberFines
);

/**
 * ==========================================================
 * Get Fine By Fine ID
 * ==========================================================
 * GET /api/v1/fines/:id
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
  getFineById
);

/**
 * ==========================================================
 * Pay Fine
 * ==========================================================
 * PATCH /api/v1/fines/:id/pay
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.patch(
  "/:id/pay",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  validate(payFineSchema),
  payFine
);

/**
 * ==========================================================
 * Delete Fine
 * ==========================================================
 * DELETE /api/v1/fines/:id
 *
 * Access:
 * ADMIN
 * ==========================================================
 */

router.delete(
  "/:id",
  authorize(ROLES.ADMIN),
  deleteFine
);

/**
 * ==========================================================
 * Export Router
 * ==========================================================
 */

export default router;
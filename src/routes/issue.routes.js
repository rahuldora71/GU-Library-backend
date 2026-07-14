import express from "express";

import {
  issueBook,
  returnBook,
  getAllIssues,
  getIssueById,
  getMemberIssueHistory,
  getOverdueIssues,
} from "../controllers/issue.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import validate from "../middleware/validate.middleware.js";

import { ROLES } from "../constants/roles.js";

import {
  issueBookSchema,
  returnBookSchema,
} from "../validations/issue.validation.js";

/**
 * ==========================================================
 * Express Router
 * ==========================================================
 */

const router = express.Router();

/**
 * ==========================================================
 * All Issue Routes Require Authentication
 * ==========================================================
 */

router.use(authenticate);

/**
 * ==========================================================
 * Issue Book
 * ==========================================================
 * POST /api/v1/issues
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
  validate(issueBookSchema),
  issueBook
);

/**
 * ==========================================================
 * Return Book
 * ==========================================================
 * PATCH /api/v1/issues/:id/return
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.patch(
  "/:id/return",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  validate(returnBookSchema),
  returnBook
);

/**
 * ==========================================================
 * Get All Issue Records
 * ==========================================================
 * GET /api/v1/issues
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
  getAllIssues
);

/**
 * ==========================================================
 * Get Overdue Books
 * ==========================================================
 * GET /api/v1/issues/overdue
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.get(
  "/overdue",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  getOverdueIssues
);

/**
 * ==========================================================
 * Get Member Issue History
 * ==========================================================
 * GET /api/v1/issues/member/:memberId
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * STUDENT (Own History - Controller Validation)
 * ==========================================================
 */

router.get(
  "/member/:memberId",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN,
    ROLES.STUDENT
  ),
  getMemberIssueHistory
);

/**
 * ==========================================================
 * Get Issue By Issue ID
 * ==========================================================
 * GET /api/v1/issues/:id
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
  getIssueById
);

/**
 * ==========================================================
 * Export Router
 * ==========================================================
 */

export default router;

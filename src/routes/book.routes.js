import express from "express";

import {
  createBook,
  getAllBooks,
  getBookById,
  searchBooks,
  updateBook,
  deleteBook,
  increaseCopies,
  decreaseCopies,
  getRecommendations,
} from "../controllers/book.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import validate from "../middleware/validate.middleware.js";

import { uploadBookCover } from "../middleware/upload.middleware.js";

import { ROLES } from "../constants/roles.js";

import {
  createBookSchema,
  updateBookSchema,
} from "../validations/book.validation.js";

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
 * Search Books
 * GET /api/v1/books/search?keyword=java
 */

router.get("/search", searchBooks);

router.get(
  "/recommendations/:memberId",
  getRecommendations
);

/**
 * Get All Books
 * GET /api/v1/books
 */

router.get("/", getAllBooks);

/**
 * Get Book By ID
 * GET /api/v1/books/:id
 */

router.get("/:id", getBookById);

/**
 * ==========================================================
 * Protected Routes
 * ==========================================================
 */

router.use(authenticate);

/**
 * ==========================================================
 * Create Book
 * POST /api/v1/books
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
  uploadBookCover,
  validate(createBookSchema),
  createBook
);

/**
 * ==========================================================
 * Update Book
 * PATCH /api/v1/books/:id
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.patch(
  "/:id",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  uploadBookCover,
  validate(updateBookSchema),
  updateBook
);

/**
 * ==========================================================
 * Increase Available Copies
 * PATCH /api/v1/books/:id/increase
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.patch(
  "/:id/increase",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  increaseCopies
);

/**
 * ==========================================================
 * Decrease Available Copies
 * PATCH /api/v1/books/:id/decrease
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.patch(
  "/:id/decrease",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  decreaseCopies
);

/**
 * ==========================================================
 * Delete Book
 * DELETE /api/v1/books/:id
 *
 * Access:
 * ADMIN
 * ==========================================================
 */

router.delete(
  "/:id",
  authorize(ROLES.ADMIN),
  deleteBook
);

/**
 * ==========================================================
 * Export Router
 * ==========================================================
 */

export default router;

import bookService from "../services/book.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/**
 * ==========================================================
 * Create Book
 * ==========================================================
 * POST /api/v1/books
 */

export const createBook = asyncHandler(async (req, res) => {
  if (req.file) {
    req.body.coverImage = {
      publicId: req.file.filename,
      url: req.file.path,
    };
  }

  const book = await bookService.createBook(
    req.body
  );

  res.status(201).json(
    new ApiResponse(
      201,
      "Book created successfully.",
      book
    )
  );
});

/**
 * ==========================================================
 * Get All Books
 * ==========================================================
 * GET /api/v1/books
 */

export const getAllBooks = asyncHandler(async (req, res) => {
  const books = await bookService.getAllBooks(req.query);

  res.status(200).json(
    new ApiResponse(
      200,
      "Books fetched successfully.",
      books
    )
  );
});

/**
 * ==========================================================
 * Get Book By Book ID
 * ==========================================================
 * GET /api/v1/books/:id
 */

export const getBookById = asyncHandler(async (req, res) => {
  const book = await bookService.getBookById(req.params.id);

  res.status(200).json(
    new ApiResponse(
      200,
      "Book fetched successfully.",
      book
    )
  );
});

/**
 * ==========================================================
 * Search Books
 * ==========================================================
 * GET /api/v1/books/search?keyword=java
 */

export const searchBooks = asyncHandler(async (req, res) => {
  const keyword = req.query.keyword || "";

  const books = await bookService.searchBooks(keyword);

  res.status(200).json(
    new ApiResponse(
      200,
      "Books fetched successfully.",
      books
    )
  );
});

/**
 * ==========================================================
 * Update Book
 * ==========================================================
 * PATCH /api/v1/books/:id
 */

export const updateBook = asyncHandler(async (req, res) => {
  if (req.file) {
    req.body.coverImage = {
      publicId: req.file.filename,
      url: req.file.path,
    };
  }

  const updatedBook = await bookService.updateBook(
    req.params.id,
    req.body
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Book updated successfully.",
      updatedBook
    )
  );
});

/**
 * ==========================================================
 * Delete Book
 * ==========================================================
 * DELETE /api/v1/books/:id
 */

export const deleteBook = asyncHandler(async (req, res) => {
  await bookService.deleteBook(req.params.id);

  res.status(200).json(
    new ApiResponse(
      200,
      "Book deleted successfully."
    )
  );
});

/**
 * ==========================================================
 * Increase Book Copies
 * ==========================================================
 * PATCH /api/v1/books/:id/increase
 */

export const increaseCopies = asyncHandler(async (req, res) => {
  const quantity = Number(req.body.quantity) || 1;

  const book = await bookService.increaseCopies(
    req.params.id,
    quantity
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Book copies increased successfully.",
      book
    )
  );
});

/**
 * ==========================================================
 * Decrease Book Copies
 * ==========================================================
 * PATCH /api/v1/books/:id/decrease
 */

export const decreaseCopies = asyncHandler(async (req, res) => {
  const quantity = Number(req.body.quantity) || 1;

  const book = await bookService.decreaseCopies(
    req.params.id,
    quantity
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Book copies decreased successfully.",
      book
    )
  );
});

/**
 * ==========================================================
 * Get Book Recommendations
 * ==========================================================
 * GET /api/v1/books/recommendations/:memberId
 */

export const getRecommendations = asyncHandler(async (req, res) => {
  const books = await bookService.getRecommendations(
    req.params.memberId
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Book recommendations fetched successfully.",
      books
    )
  );
});

import bookRepository from "../repositories/book.repository.js";

import ApiError from "../utils/ApiError.js";

import {
  deleteFromCloudinary,
} from "../config/cloudinary.js";

/**
 * ==========================================================
 * Create Book
 * ==========================================================
 */

const createBook = async (bookData) => {
  const existingBook =
    await bookRepository.findBookByISBN(bookData.isbn);

  if (existingBook) {
    throw new ApiError(
      409,
      "Book with this ISBN already exists."
    );
  }

  if (!bookData.availableCopies) {
    bookData.availableCopies = bookData.totalCopies;
  }

  return await bookRepository.createBook(bookData);
};

/**
 * ==========================================================
 * Get All Books
 * ==========================================================
 */

const getAllBooks = async (query = {}) => {
  const filter = {
    isActive: true,
  };

  if (query.subject) filter.subject = query.subject;
  if (query.author) {
    filter.author = new RegExp(query.author, "i");
  }
  if (query.status) filter.status = query.status;

  const sortMap = {
    title: { title: 1 },
    newest: { createdAt: -1 },
    availability: { availableCopies: -1 },
  };

  return await bookRepository.getAllBooks(filter, {
    sort: sortMap[query.sort] || sortMap.newest,
    page: Number(query.page) || 1,
    limit: Number(query.limit) || 50,
  });
};

/**
 * ==========================================================
 * Get Book By Book ID
 * ==========================================================
 */

const getBookById = async (bookId) => {
  const book =
    await bookRepository.findBookByBookId(bookId);

  if (!book) {
    throw new ApiError(404, "Book not found.");
  }

  return book;
};

/**
 * ==========================================================
 * Search Books
 * ==========================================================
 */

const searchBooks = async (keyword) => {
  return await bookRepository.searchBooks(keyword);
};

/**
 * ==========================================================
 * Update Book
 * ==========================================================
 */

const updateBook = async (
  bookId,
  updateData
) => {
  const book =
    await bookRepository.findBookByBookId(bookId);

  if (!book) {
    throw new ApiError(404, "Book not found.");
  }

  /**
   * Check ISBN
   */

  if (
    updateData.isbn &&
    updateData.isbn !== book.isbn
  ) {
    const existingBook =
      await bookRepository.findBookByISBN(
        updateData.isbn
      );

    if (existingBook) {
      throw new ApiError(
        409,
        "ISBN already exists."
      );
    }
  }

  /**
   * Delete Old Cover Image
   */

  if (
    updateData.coverImage &&
    book.coverImage?.publicId
  ) {
    await deleteFromCloudinary(
      book.coverImage.publicId
    );
  }

  return await bookRepository.updateBook(
    book._id,
    updateData
  );
};

/**
 * ==========================================================
 * Delete Book
 * ==========================================================
 */

const deleteBook = async (bookId) => {
  const book =
    await bookRepository.findBookByBookId(bookId);

  if (!book) {
    throw new ApiError(404, "Book not found.");
  }

  /**
   * Delete Cover Image
   */

  if (book.coverImage?.publicId) {
    await deleteFromCloudinary(
      book.coverImage.publicId
    );
  }

  await bookRepository.deleteBook(book._id);

  return true;
};

/**
 * ==========================================================
 * Increase Copies
 * ==========================================================
 */

const increaseCopies = async (
  bookId,
  quantity = 1
) => {
  const book =
    await bookRepository.findBookByBookId(bookId);

  if (!book) {
    throw new ApiError(404, "Book not found.");
  }

  book.totalCopies += quantity;
  book.availableCopies += quantity;

  return await book.save();
};

/**
 * ==========================================================
 * Decrease Copies
 * ==========================================================
 */

const decreaseCopies = async (
  bookId,
  quantity = 1
) => {
  const book =
    await bookRepository.findBookByBookId(bookId);

  if (!book) {
    throw new ApiError(404, "Book not found.");
  }

  if (book.availableCopies < quantity) {
    throw new ApiError(
      400,
      "Insufficient available copies."
    );
  }

  book.totalCopies -= quantity;
  book.availableCopies -= quantity;

  return await book.save();
};

/**
 * ==========================================================
 * Get Recommendations
 * ==========================================================
 */

const getRecommendations = async (memberId) => {
  const { default: issueRepository } = await import(
    "../repositories/issue.repository.js"
  );
  const { default: userRepository } = await import(
    "../repositories/user.repository.js"
  );

  const member =
    await userRepository.findUserByUserId(memberId);

  if (!member) {
    throw new ApiError(404, "Member not found.");
  }

  const history =
    await issueRepository.getIssueHistoryByMember(
      member._id
    );

  const subjects = [
    ...new Set(
      history
        .map((issue) => issue.bookId?.subject)
        .filter(Boolean)
    ),
  ];

  const borrowedBookIds = history
    .map((issue) => issue.bookId?._id)
    .filter(Boolean);

  if (subjects.length > 0) {
    const subjectMatches =
      await bookRepository.getBooksBySubjects(
        subjects,
        borrowedBookIds,
        10
      );

    if (subjectMatches.length > 0) {
      return subjectMatches;
    }
  }

  return await bookRepository.getAllBooks(
    {
      isActive: true,
      availableCopies: { $gt: 0 },
    },
    {
      sort: { createdAt: -1 },
      limit: 10,
    }
  );
};

/**
 * ==========================================================
 * Export Service
 * ==========================================================
 */

export default {
  createBook,
  getAllBooks,
  getBookById,
  searchBooks,
  updateBook,
  deleteBook,
  increaseCopies,
  decreaseCopies,
  getRecommendations,
};

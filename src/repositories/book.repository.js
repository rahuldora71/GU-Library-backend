import Book from "../models/Book.js";

/**
 * ==========================================================
 * Book Repository
 * ==========================================================
 * Handles all database operations related to Books.
 * ==========================================================
 */

/**
 * Create Book
 */

const createBook = async (bookData) => {
  return await Book.create(bookData);
};

/**
 * Get All Books
 */

const getAllBooks = async (filter = {}, options = {}) => {
  const {
    sort = { createdAt: -1 },
    page = 1,
    limit = 50,
  } = options;

  return await Book.find(filter)
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit);
};

/**
 * Find Book By MongoDB ID
 */

const findBookById = async (id) => {
  return await Book.findById(id);
};

/**
 * Find Book By Book ID
 */

const findBookByBookId = async (bookId) => {
  return await Book.findOne({ bookId });
};

/**
 * Find Book By ISBN
 */

const findBookByISBN = async (isbn) => {
  return await Book.findOne({ isbn });
};

/**
 * Search Books
 */

const searchBooks = async (keyword) => {
  if (!keyword?.trim()) {
    return await getAllBooks({ isActive: true });
  }

  return await Book.find({
    isActive: true,
    $text: {
      $search: keyword,
    },
  });
};

/**
 * Find Books By Subjects
 */

const getBooksBySubjects = async (
  subjects,
  excludedIds = [],
  limit = 10
) => {
  return await Book.find({
    isActive: true,
    subject: { $in: subjects },
    _id: { $nin: excludedIds },
  }).limit(limit);
};

/**
 * Update Book
 */

const updateBook = async (id, updateData) => {
  return await Book.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Increase Available Copies
 */

const increaseCopies = async (
  id,
  quantity = 1
) => {
  return await Book.findByIdAndUpdate(
    id,
    {
      $inc: {
        availableCopies: quantity,
      },
    },
    {
      new: true,
    }
  );
};

/**
 * Decrease Available Copies
 */

const decreaseCopies = async (
  id,
  quantity = 1
) => {
  return await Book.findByIdAndUpdate(
    id,
    {
      $inc: {
        availableCopies: -quantity,
      },
    },
    {
      new: true,
    }
  );
};

/**
 * Delete Book
 */

const deleteBook = async (id) => {
  return await Book.findByIdAndDelete(id);
};

/**
 * Update Cover Image
 */

const updateCoverImage = async (
  id,
  coverImage
) => {
  return await Book.findByIdAndUpdate(
    id,
    {
      coverImage,
    },
    {
      new: true,
    }
  );
};

/**
 * ==========================================================
 * Export Repository
 * ==========================================================
 */

export default {
  createBook,
  getAllBooks,
  findBookById,
  findBookByBookId,
  findBookByISBN,
  searchBooks,
  getBooksBySubjects,
  updateBook,
  increaseCopies,
  decreaseCopies,
  deleteBook,
  updateCoverImage,
};

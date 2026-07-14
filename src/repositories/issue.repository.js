import Issue from "../models/Issue.js";

/**
 * ==========================================================
 * Issue Repository
 * ==========================================================
 * Handles all database operations related to Book Issues.
 * ==========================================================
 */

/**
 * Create Issue
 */
const createIssue = async (issueData) => {
  return await Issue.create(issueData);
};

/**
 * Find Issue By MongoDB ID
 */
const findIssueById = async (id) => {
  return await Issue.findById(id)
    .populate("memberId")
    .populate("bookId")
    .populate("issuedBy");
};

/**
 * Find Issue By Custom Issue ID
 */
const findIssueByIssueId = async (issueId) => {
  return await Issue.findOne({ issueId })
    .populate("memberId")
    .populate("bookId")
    .populate("issuedBy");
};

/**
 * Get All Issues
 */
const getAllIssues = async (filter = {}) => {
  return await Issue.find(filter)
    .populate("memberId")
    .populate("bookId")
    .populate("issuedBy")
    .sort({ createdAt: -1 });
};

/**
 * Get Member Active Issues
 */
const getActiveIssuesByMember = async (memberId) => {
  return await Issue.find({
    memberId,
    status: "ISSUED",
  })
    .populate("bookId")
    .sort({ createdAt: -1 });
};

/**
 * Get Member Issue History
 */
const getIssueHistoryByMember = async (memberId) => {
  return await Issue.find({
    memberId,
  })
    .populate("bookId")
    .populate("issuedBy")
    .sort({ createdAt: -1 });
};

/**
 * Get Book Active Issue
 */
const getBookActiveIssue = async (bookId) => {
  return await Issue.findOne({
    bookId,
    status: "ISSUED",
  });
};

/**
 * Get Member Active Issue For A Book
 */

const getMemberBookActiveIssue = async (
  memberId,
  bookId
) => {
  return await Issue.findOne({
    memberId,
    bookId,
    status: "ISSUED",
  });
};

/**
 * Get Overdue Issues
 */
const getOverdueIssues = async () => {
  return await Issue.find({
    dueDate: {
      $lt: new Date(),
    },
    status: "ISSUED",
  })
    .populate("memberId")
    .populate("bookId");
};

/**
 * Get Most Borrowed Books
 */

const getMostBorrowedBooks = async (limit = 10) => {
  return await Issue.aggregate([
    {
      $group: {
        _id: "$bookId",
        borrowCount: { $sum: 1 },
      },
    },
    { $sort: { borrowCount: -1 } },
    { $limit: limit },
    {
      $lookup: {
        from: "books",
        localField: "_id",
        foreignField: "_id",
        as: "book",
      },
    },
    { $unwind: "$book" },
  ]);
};

/**
 * Return Book
 */
const returnBook = async (
  issueId,
  updateData
) => {
  return await Issue.findByIdAndUpdate(
    issueId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Update Issue
 */
const updateIssue = async (
  issueId,
  updateData
) => {
  return await Issue.findByIdAndUpdate(
    issueId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Delete Issue
 */
const deleteIssue = async (issueId) => {
  return await Issue.findByIdAndDelete(issueId);
};

/**
 * ==========================================================
 * Export Repository
 * ==========================================================
 */

export default {
  createIssue,
  findIssueById,
  findIssueByIssueId,
  getAllIssues,
  getActiveIssuesByMember,
  getIssueHistoryByMember,
  getBookActiveIssue,
  getMemberBookActiveIssue,
  getOverdueIssues,
  getMostBorrowedBooks,
  returnBook,
  updateIssue,
  deleteIssue,
};

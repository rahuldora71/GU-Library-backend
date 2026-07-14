import issueRepository from "../repositories/issue.repository.js";
import userRepository from "../repositories/user.repository.js";
import bookRepository from "../repositories/book.repository.js";
import fineRepository from "../repositories/fine.repository.js";

import ApiError from "../utils/ApiError.js";

/**
 * ==========================================================
 * Issue Book
 * ==========================================================
 */

const issueBook = async ({
  memberId,
  bookId,
  issuedBy,
}) => {
  /**
   * Check Member
   */
  const member = await userRepository.findUserByUserId(memberId);

  if (!member) {
    throw new ApiError(404, "Member not found.");
  }

  /**
   * Check Book
   */
  const book = await bookRepository.findBookByBookId(bookId);

  if (!book) {
    throw new ApiError(404, "Book not found.");
  }

  /**
   * Check Book Availability
   */
  if (book.availableCopies <= 0) {
    throw new ApiError(400, "Book is currently unavailable.");
  }

  /**
   * Check Member Borrow Limit
   */
  const activeIssues = await issueRepository.getActiveIssuesByMember(
    member._id
  );

  const maxBooks = Number(process.env.MAX_BOOKS_PER_MEMBER);

  if (activeIssues.length >= maxBooks) {
    throw new ApiError(
      400,
      `Member can borrow maximum ${maxBooks} books.`
    );
  }

  /**
   * Check Duplicate Issue
   */
  const existingIssue =
    await issueRepository.getMemberBookActiveIssue(
      member._id,
      book._id
    );

  if (existingIssue) {
    throw new ApiError(
      400,
      "This member already has this book issued."
    );
  }

  /**
   * Calculate Due Date
   */
  const dueDate = new Date();

  dueDate.setDate(
    dueDate.getDate() +
      Number(process.env.LOAN_PERIOD_DAYS)
  );

  /**
   * Create Issue
   */
  const issue = await issueRepository.createIssue({
    memberId: member._id,
    bookId: book._id,
    issuedBy,
    dueDate,
  });

  /**
   * Reduce Available Copies
   */
  book.availableCopies -= 1;
  await book.save();

  return issue;
};

/**
 * ==========================================================
 * Return Book
 * ==========================================================
 */

const returnBook = async (
  issueId,
  condition,
  remarks = ""
) => {
  const issue =
    await issueRepository.findIssueByIssueId(issueId);

  if (!issue) {
    throw new ApiError(404, "Issue not found.");
  }

  if (issue.status === "RETURNED") {
    throw new ApiError(
      400,
      "Book has already been returned."
    );
  }

  /**
   * Fine Calculation
   */
  let fineAmount = 0;
  let overdueDays = 0;

  const today = new Date();

  if (today > issue.dueDate) {
    const difference =
      today.getTime() - issue.dueDate.getTime();

    overdueDays = Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );

    fineAmount =
      overdueDays *
      Number(process.env.FINE_RATE_PER_DAY);
  }

  /**
   * Update Issue
   */
  const updatedIssue =
    await issueRepository.returnBook(issue._id, {
      returnedAt: today,
      status: "RETURNED",
      condition,
      remarks,
      fineAmount,
    });

  /**
   * Increase Available Copies
   */
  issue.bookId.availableCopies += 1;
  await issue.bookId.save();

  if (fineAmount > 0) {
    const existingFine =
      await fineRepository.findFineByIssueId(issue._id);

    if (!existingFine) {
      await fineRepository.createFine({
        issueId: issue._id,
        memberId: issue.memberId._id,
        daysOverdue: overdueDays,
        amount: fineAmount,
      });
    }
  }

  return updatedIssue;
};

/**
 * ==========================================================
 * Get All Issues
 * ==========================================================
 */

const getAllIssues = async () => {
  return await issueRepository.getAllIssues();
};

/**
 * ==========================================================
 * Get Issue By ID
 * ==========================================================
 */

const getIssueById = async (issueId) => {
  const issue =
    await issueRepository.findIssueByIssueId(issueId);

  if (!issue) {
    throw new ApiError(404, "Issue not found.");
  }

  return issue;
};

/**
 * ==========================================================
 * Get Member Issue History
 * ==========================================================
 */

const getMemberIssueHistory = async (memberId) => {
  const member =
    await userRepository.findUserByUserId(memberId);

  if (!member) {
    throw new ApiError(404, "Member not found.");
  }

  return await issueRepository.getIssueHistoryByMember(
    member._id
  );
};

/**
 * ==========================================================
 * Get Overdue Issues
 * ==========================================================
 */

const getOverdueIssues = async () => {
  return await issueRepository.getOverdueIssues();
};

/**
 * ==========================================================
 * Export Service
 * ==========================================================
 */

export default {
  issueBook,
  returnBook,
  getAllIssues,
  getIssueById,
  getMemberIssueHistory,
  getOverdueIssues,
};

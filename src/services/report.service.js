import Book from "../models/Book.js";
import Fine from "../models/Fine.js";
import Issue from "../models/Issue.js";
import Reservation from "../models/Reservation.js";
import User from "../models/User.js";
import issueRepository from "../repositories/issue.repository.js";

/**
 * ==========================================================
 * Top Borrowed Books Report
 * ==========================================================
 */

const getTopBooks = async (limit = 10) => {
  return await issueRepository.getMostBorrowedBooks(
    Number(limit) || 10
  );
};

/**
 * ==========================================================
 * Dashboard Summary Report
 * ==========================================================
 */

const getDashboardSummary = async () => {
  const [
    totalBooks,
    availableBooks,
    totalMembers,
    activeIssues,
    pendingReservations,
    unpaidFines,
  ] = await Promise.all([
    Book.countDocuments({ isActive: true }),
    Book.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: null,
          copies: { $sum: "$availableCopies" },
        },
      },
    ]),
    User.countDocuments({ isActive: true }),
    Issue.countDocuments({ status: "ISSUED" }),
    Reservation.countDocuments({ status: "PENDING" }),
    Fine.aggregate([
      { $match: { paid: false } },
      {
        $group: {
          _id: null,
          amount: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  return {
    totalBooks,
    availableCopies: availableBooks[0]?.copies || 0,
    totalMembers,
    activeIssues,
    pendingReservations,
    unpaidFineAmount: unpaidFines[0]?.amount || 0,
    unpaidFineCount: unpaidFines[0]?.count || 0,
  };
};

export default {
  getTopBooks,
  getDashboardSummary,
};

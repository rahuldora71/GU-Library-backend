import fineRepository from "../repositories/fine.repository.js";
import issueRepository from "../repositories/issue.repository.js";
import userRepository from "../repositories/user.repository.js";

import ApiError from "../utils/ApiError.js";

/**
 * ==========================================================
 * Create Fine
 * ==========================================================
 */

const createFine = async (issueId) => {
  const issue = await issueRepository.findIssueByIssueId(issueId);

  if (!issue) {
    throw new ApiError(404, "Issue not found.");
  }

  const existingFine = await fineRepository.findFineByIssueId(
    issue._id
  );

  if (existingFine) {
    throw new ApiError(
      409,
      "Fine already exists for this issue."
    );
  }

  if (issue.returnedAt) {
    throw new ApiError(
      400,
      "Book has already been returned."
    );
  }

  const today = new Date();

  if (today <= issue.dueDate) {
    throw new ApiError(
      400,
      "Book is not overdue."
    );
  }

  const overdueDays = Math.ceil(
    (today.getTime() - issue.dueDate.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const amount =
    overdueDays *
    Number(process.env.FINE_RATE_PER_DAY);

  return await fineRepository.createFine({
    issueId: issue._id,
    memberId: issue.memberId._id,
    daysOverdue: overdueDays,
    amount,
  });
};

/**
 * ==========================================================
 * Get All Fines
 * ==========================================================
 */

const getAllFines = async () => {
  return await fineRepository.getAllFines();
};

/**
 * ==========================================================
 * Get Fine By Fine ID
 * ==========================================================
 */

const getFineById = async (fineId) => {
  const fine =
    await fineRepository.findFineByFineId(fineId);

  if (!fine) {
    throw new ApiError(404, "Fine not found.");
  }

  return fine;
};

/**
 * ==========================================================
 * Get Member Fines
 * ==========================================================
 */

const getMemberFines = async (memberId) => {
  const member =
    await userRepository.findUserByUserId(memberId);

  if (!member) {
    throw new ApiError(404, "Member not found.");
  }

  return await fineRepository.getMemberFines(
    member._id
  );
};

/**
 * ==========================================================
 * Get Unpaid Fines
 * ==========================================================
 */

const getUnpaidFines = async () => {
  return await fineRepository.getUnpaidFines();
};

/**
 * ==========================================================
 * Get Paid Fines
 * ==========================================================
 */

const getPaidFines = async () => {
  return await fineRepository.getPaidFines();
};

/**
 * ==========================================================
 * Pay Fine
 * ==========================================================
 */

const payFine = async (
  fineId,
  paymentMethod,
  transactionId = ""
) => {
  const fine =
    await fineRepository.findFineByFineId(fineId);

  if (!fine) {
    throw new ApiError(404, "Fine not found.");
  }

  if (fine.paid) {
    throw new ApiError(
      400,
      "Fine has already been paid."
    );
  }

  return await fineRepository.markFineAsPaid(
    fine._id,
    paymentMethod,
    transactionId
  );
};

/**
 * ==========================================================
 * Delete Fine
 * ==========================================================
 */

const deleteFine = async (fineId) => {
  const fine =
    await fineRepository.findFineByFineId(fineId);

  if (!fine) {
    throw new ApiError(404, "Fine not found.");
  }

  await fineRepository.deleteFine(fine._id);

  return true;
};

/**
 * ==========================================================
 * Export Service
 * ==========================================================
 */

export default {
  createFine,
  getAllFines,
  getFineById,
  getMemberFines,
  getUnpaidFines,
  getPaidFines,
  payFine,
  deleteFine,
};
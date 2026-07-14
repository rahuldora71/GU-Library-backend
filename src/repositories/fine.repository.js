import Fine from "../models/Fine.js";

/**
 * ==========================================================
 * Fine Repository
 * ==========================================================
 * Handles all database operations related to Fines.
 * ==========================================================
 */

/**
 * Create Fine
 */
const createFine = async (fineData) => {
  return await Fine.create(fineData);
};

/**
 * Find Fine By MongoDB ID
 */
const findFineById = async (id) => {
  return await Fine.findById(id)
    .populate("memberId")
    .populate("issueId");
};

/**
 * Find Fine By Fine ID
 */
const findFineByFineId = async (fineId) => {
  return await Fine.findOne({ fineId })
    .populate("memberId")
    .populate("issueId");
};

/**
 * Find Fine By Issue ID
 */
const findFineByIssueId = async (issueId) => {
  return await Fine.findOne({ issueId })
    .populate("memberId")
    .populate("issueId");
};

/**
 * Get All Fines
 */
const getAllFines = async (filter = {}) => {
  return await Fine.find(filter)
    .populate("memberId")
    .populate("issueId")
    .sort({ createdAt: -1 });
};

/**
 * Get Member Fines
 */
const getMemberFines = async (memberId) => {
  return await Fine.find({
    memberId,
  })
    .populate("issueId")
    .sort({ createdAt: -1 });
};

/**
 * Get Unpaid Fines
 */
const getUnpaidFines = async () => {
  return await Fine.find({
    paid: false,
  })
    .populate("memberId")
    .populate("issueId")
    .sort({ createdAt: -1 });
};

/**
 * Get Paid Fines
 */
const getPaidFines = async () => {
  return await Fine.find({
    paid: true,
  })
    .populate("memberId")
    .populate("issueId")
    .sort({ createdAt: -1 });
};

/**
 * Update Fine
 */
const updateFine = async (id, updateData) => {
  return await Fine.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Mark Fine As Paid
 */
const markFineAsPaid = async (
  id,
  paymentMethod,
  transactionId = ""
) => {
  return await Fine.findByIdAndUpdate(
    id,
    {
      paid: true,
      paidAt: new Date(),
      paymentMethod,
      transactionId,
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Delete Fine
 */
const deleteFine = async (id) => {
  return await Fine.findByIdAndDelete(id);
};

/**
 * ==========================================================
 * Export Repository
 * ==========================================================
 */

export default {
  createFine,
  findFineById,
  findFineByFineId,
  findFineByIssueId,
  getAllFines,
  getMemberFines,
  getUnpaidFines,
  getPaidFines,
  updateFine,
  markFineAsPaid,
  deleteFine,
};
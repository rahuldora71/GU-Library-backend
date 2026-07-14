import Reservation from "../models/Reservation.js";

/**
 * ==========================================================
 * Reservation Repository
 * ==========================================================
 * Handles all database operations related to Reservations.
 * ==========================================================
 */

/**
 * Create Reservation
 */
const createReservation = async (reservationData) => {
  return await Reservation.create(reservationData);
};

/**
 * Find Reservation By MongoDB ID
 */
const findReservationById = async (id) => {
  return await Reservation.findById(id)
    .populate("memberId")
    .populate("bookId");
};

/**
 * Find Reservation By Reservation ID
 */
const findReservationByReservationId = async (
  reservationId
) => {
  return await Reservation.findOne({
    reservationId,
  })
    .populate("memberId")
    .populate("bookId");
};

/**
 * Get All Reservations
 */
const getAllReservations = async (
  filter = {}
) => {
  return await Reservation.find(filter)
    .populate("memberId")
    .populate("bookId")
    .sort({ createdAt: -1 });
};

/**
 * Get Reservations By Member
 */
const getReservationsByMember = async (
  memberId
) => {
  return await Reservation.find({
    memberId,
  })
    .populate("bookId")
    .sort({ createdAt: -1 });
};

/**
 * Get Reservations By Book
 */
const getReservationsByBook = async (
  bookId
) => {
  return await Reservation.find({
    bookId,
  })
    .populate("memberId")
    .sort({ createdAt: 1 });
};

/**
 * Find Active Reservation
 */
const findActiveReservation = async (
  memberId,
  bookId
) => {
  return await Reservation.findOne({
    memberId,
    bookId,
    status: {
      $in: [
        "PENDING",
        "READY_FOR_PICKUP",
      ],
    },
  });
};

/**
 * Update Reservation
 */
const updateReservation = async (
  id,
  updateData
) => {
  return await Reservation.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Delete Reservation
 */
const deleteReservation = async (id) => {
  return await Reservation.findByIdAndDelete(id);
};

/**
 * Get Pending Reservations
 */
const getPendingReservations = async () => {
  return await Reservation.find({
    status: "PENDING",
  })
    .populate("memberId")
    .populate("bookId");
};

/**
 * Get Expired Reservations
 */
const getExpiredReservations = async () => {
  return await Reservation.find({
    status: "READY_FOR_PICKUP",
    expiresAt: {
      $lt: new Date(),
    },
  })
    .populate("memberId")
    .populate("bookId");
};

/**
 * Export Repository
 */

export default {
  createReservation,
  findReservationById,
  findReservationByReservationId,
  getAllReservations,
  getReservationsByMember,
  getReservationsByBook,
  findActiveReservation,
  updateReservation,
  deleteReservation,
  getPendingReservations,
  getExpiredReservations,
};
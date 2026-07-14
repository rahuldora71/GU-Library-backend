import reservationRepository from "../repositories/reservation.repository.js";
import userRepository from "../repositories/user.repository.js";
import bookRepository from "../repositories/book.repository.js";

import ApiError from "../utils/ApiError.js";

/**
 * ==========================================================
 * Create Reservation
 * ==========================================================
 */

const createReservation = async ({
  memberId,
  bookId,
}) => {
  /**
   * Check Member
   */
  const member = await userRepository.findUserByUserId(
    memberId
  );

  if (!member) {
    throw new ApiError(404, "Member not found.");
  }

  /**
   * Check Book
   */
  const book = await bookRepository.findBookByBookId(
    bookId
  );

  if (!book) {
    throw new ApiError(404, "Book not found.");
  }

  /**
   * Check Existing Reservation
   */
  const existingReservation =
    await reservationRepository.findActiveReservation(
      member._id,
      book._id
    );

  if (existingReservation) {
    throw new ApiError(
      409,
      "Book is already reserved by this member."
    );
  }

  /**
   * Create Reservation
   */
  const reservation =
    await reservationRepository.createReservation({
      memberId: member._id,
      bookId: book._id,
    });

  return reservation;
};

/**
 * ==========================================================
 * Get All Reservations
 * ==========================================================
 */

const getAllReservations = async () => {
  return await reservationRepository.getAllReservations();
};

/**
 * ==========================================================
 * Get Reservation By Reservation ID
 * ==========================================================
 */

const getReservationById = async (
  reservationId
) => {
  const reservation =
    await reservationRepository.findReservationByReservationId(
      reservationId
    );

  if (!reservation) {
    throw new ApiError(
      404,
      "Reservation not found."
    );
  }

  return reservation;
};

/**
 * ==========================================================
 * Get Member Reservations
 * ==========================================================
 */

const getMemberReservations = async (
  memberId
) => {
  const member = await userRepository.findUserByUserId(
    memberId
  );

  if (!member) {
    throw new ApiError(404, "Member not found.");
  }

  return await reservationRepository.getReservationsByMember(
    member._id
  );
};

/**
 * ==========================================================
 * Update Reservation Status
 * ==========================================================
 */

const updateReservationStatus = async (
  reservationId,
  status
) => {
  const reservation =
    await reservationRepository.findReservationByReservationId(
      reservationId
    );

  if (!reservation) {
    throw new ApiError(
      404,
      "Reservation not found."
    );
  }

  const updateData = {
    status,
  };

  /**
   * Ready For Pickup
   */
  if (status === "READY_FOR_PICKUP") {
    updateData.notified = true;
    updateData.notifiedAt = new Date();

    const expiryDate = new Date();

    expiryDate.setDate(expiryDate.getDate() + 2);

    updateData.expiresAt = expiryDate;
  }

  /**
   * Fulfilled
   */
  if (status === "FULFILLED") {
    updateData.expiresAt = null;
  }

  return await reservationRepository.updateReservation(
    reservation._id,
    updateData
  );
};

/**
 * ==========================================================
 * Cancel Reservation
 * ==========================================================
 */

const cancelReservation = async (
  reservationId
) => {
  const reservation =
    await reservationRepository.findReservationByReservationId(
      reservationId
    );

  if (!reservation) {
    throw new ApiError(
      404,
      "Reservation not found."
    );
  }

  return await reservationRepository.updateReservation(
    reservation._id,
    {
      status: "CANCELLED",
    }
  );
};

/**
 * ==========================================================
 * Delete Reservation
 * ==========================================================
 */

const deleteReservation = async (
  reservationId
) => {
  const reservation =
    await reservationRepository.findReservationByReservationId(
      reservationId
    );

  if (!reservation) {
    throw new ApiError(
      404,
      "Reservation not found."
    );
  }

  await reservationRepository.deleteReservation(
    reservation._id
  );

  return true;
};

/**
 * ==========================================================
 * Get Pending Reservations
 * ==========================================================
 */

const getPendingReservations = async () => {
  return await reservationRepository.getPendingReservations();
};

/**
 * ==========================================================
 * Get Expired Reservations
 * ==========================================================
 */

const getExpiredReservations = async () => {
  return await reservationRepository.getExpiredReservations();
};

/**
 * ==========================================================
 * Export Service
 * ==========================================================
 */

export default {
  createReservation,
  getAllReservations,
  getReservationById,
  getMemberReservations,
  updateReservationStatus,
  cancelReservation,
  deleteReservation,
  getPendingReservations,
  getExpiredReservations,
};
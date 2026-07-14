import reservationService from "../services/reservation.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/**
 * ==========================================================
 * Create Reservation
 * ==========================================================
 * POST /api/v1/reservations
 */
export const createReservation = asyncHandler(async (req, res) => {
  const reservation = await reservationService.createReservation({
    // Always use the authenticated student, never a client-provided memberId.
    memberId: req.user.userId,

    // Works for both POST /reservations/:bookId and POST /reservations.
    bookId: req.params.bookId || req.body?.bookId,
  });

  res.status(201).json(
    new ApiResponse(
      201,
      "Book reserved successfully.",
      reservation
    )
  );
});
/**
 * ==========================================================
 * Get All Reservations
 * ==========================================================
 * GET /api/v1/reservations
 */

export const getAllReservations = asyncHandler(async (req, res) => {
  const reservations =
    await reservationService.getAllReservations();

  res.status(200).json(
    new ApiResponse(
      200,
      "Reservations fetched successfully.",
      reservations
    )
  );
});

/**
 * ==========================================================
 * Get Reservation By ID
 * ==========================================================
 * GET /api/v1/reservations/:id
 */

export const getReservationById = asyncHandler(async (req, res) => {
  const reservation =
    await reservationService.getReservationById(
      req.params.id
    );

  res.status(200).json(
    new ApiResponse(
      200,
      "Reservation fetched successfully.",
      reservation
    )
  );
});

/**
 * ==========================================================
 * Get Member Reservations
 * ==========================================================
 * GET /api/v1/reservations/member/:memberId
 */

export const getMemberReservations = asyncHandler(async (req, res) => {
  const reservations =
    await reservationService.getMemberReservations(
      req.params.memberId
    );

  res.status(200).json(
    new ApiResponse(
      200,
      "Member reservations fetched successfully.",
      reservations
    )
  );
});

/**
 * ==========================================================
 * Update Reservation Status
 * ==========================================================
 * PATCH /api/v1/reservations/:id/status
 */

export const updateReservationStatus = asyncHandler(async (req, res) => {
  const reservation =
    await reservationService.updateReservationStatus(
      req.params.id,
      req.body.status
    );

  res.status(200).json(
    new ApiResponse(
      200,
      "Reservation status updated successfully.",
      reservation
    )
  );
});

/**
 * ==========================================================
 * Cancel Reservation
 * ==========================================================
 * PATCH /api/v1/reservations/:id/cancel
 */

export const cancelReservation = asyncHandler(async (req, res) => {
  const reservation =
    await reservationService.cancelReservation(
      req.params.id
    );

  res.status(200).json(
    new ApiResponse(
      200,
      "Reservation cancelled successfully.",
      reservation
    )
  );
});

/**
 * ==========================================================
 * Delete Reservation
 * ==========================================================
 * DELETE /api/v1/reservations/:id
 */

export const deleteReservation = asyncHandler(async (req, res) => {
  await reservationService.deleteReservation(
    req.params.id
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Reservation deleted successfully."
    )
  );
});

/**
 * ==========================================================
 * Get Pending Reservations
 * ==========================================================
 * GET /api/v1/reservations/pending
 */

export const getPendingReservations = asyncHandler(async (req, res) => {
  const reservations =
    await reservationService.getPendingReservations();

  res.status(200).json(
    new ApiResponse(
      200,
      "Pending reservations fetched successfully.",
      reservations
    )
  );
});

/**
 * ==========================================================
 * Get Expired Reservations
 * ==========================================================
 * GET /api/v1/reservations/expired
 */

export const getExpiredReservations = asyncHandler(async (req, res) => {
  const reservations =
    await reservationService.getExpiredReservations();

  res.status(200).json(
    new ApiResponse(
      200,
      "Expired reservations fetched successfully.",
      reservations
    )
  );
});

import express from "express";

import {
  createReservation,
  getAllReservations,
  getReservationById,
  getMemberReservations,
  updateReservationStatus,
  cancelReservation,
  deleteReservation,
  getPendingReservations,
  getExpiredReservations,
} from "../controllers/reservation.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import validate from "../middleware/validate.middleware.js";

import { ROLES } from "../constants/roles.js";

import {
  createReservationSchema,
  updateReservationStatusSchema,
} from "../validations/reservation.validation.js";

/**
 * ==========================================================
 * Express Router
 * ==========================================================
 */

const router = express.Router();

/**
 * ==========================================================
 * All Reservation Routes Require Authentication
 * ==========================================================
 */

router.use(authenticate);

/**
 * ==========================================================
 * Create Reservation
 * ==========================================================
 * POST /api/v1/reservations
 *
 * Access:
 * STUDENT
 * ==========================================================
 */

router.post(
  "/",
  authorize(ROLES.STUDENT),
  validate(createReservationSchema),
  createReservation
);

router.post(
  "/:bookId",
  authorize(ROLES.STUDENT),
  createReservation
);

/**
 * ==========================================================
 * Get All Reservations
 * ==========================================================
 * GET /api/v1/reservations
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.get(
  "/",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  getAllReservations
);

/**
 * ==========================================================
 * Get Pending Reservations
 * ==========================================================
 * GET /api/v1/reservations/pending
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.get(
  "/pending",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  getPendingReservations
);

/**
 * ==========================================================
 * Get Expired Reservations
 * ==========================================================
 * GET /api/v1/reservations/expired
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.get(
  "/expired",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  getExpiredReservations
);

/**
 * ==========================================================
 * Get Member Reservations
 * ==========================================================
 * GET /api/v1/reservations/member/:memberId
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * STUDENT
 * ==========================================================
 */

router.get(
  "/member/:memberId",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN,
    ROLES.STUDENT
  ),
  getMemberReservations
);

/**
 * ==========================================================
 * Get Reservation By ID
 * ==========================================================
 * GET /api/v1/reservations/:id
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * STUDENT
 * ==========================================================
 */

router.get(
  "/:id",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN,
    ROLES.STUDENT
  ),
  getReservationById
);

/**
 * ==========================================================
 * Update Reservation Status
 * ==========================================================
 * PATCH /api/v1/reservations/:id/status
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.patch(
  "/:id/status",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  validate(updateReservationStatusSchema),
  updateReservationStatus
);

/**
 * ==========================================================
 * Cancel Reservation
 * ==========================================================
 * PATCH /api/v1/reservations/:id/cancel
 *
 * Access:
 * STUDENT
 * ==========================================================
 */

router.patch(
  "/:id/cancel",
  authorize(ROLES.STUDENT),
  cancelReservation
);

/**
 * ==========================================================
 * Delete Reservation
 * ==========================================================
 * DELETE /api/v1/reservations/:id
 *
 * Access:
 * ADMIN
 * ==========================================================
 */

router.delete(
  "/:id",
  authorize(ROLES.ADMIN),
  deleteReservation
);

/**
 * ==========================================================
 * Export Router
 * ==========================================================
 */

export default router;

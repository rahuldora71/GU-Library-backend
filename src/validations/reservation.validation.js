import { z } from "zod";

/**
 * ==========================================================
 * Reservation Status Enum
 * ==========================================================
 */

const reservationStatus = [
  "PENDING",
  "READY_FOR_PICKUP",
  "FULFILLED",
  "CANCELLED",
  "EXPIRED",
];

/**
 * ==========================================================
 * Create Reservation Validation Schema
 * ==========================================================
 */

export const createReservationSchema = z.object({
  memberId: z
    .string()
    .trim()
    .uuid("Invalid Member ID."),

  bookId: z
    .string()
    .trim()
    .uuid("Invalid Book ID."),
});

/**
 * ==========================================================
 * Update Reservation Status Validation Schema
 * ==========================================================
 */

export const updateReservationStatusSchema = z.object({
  status: z.enum(reservationStatus, {
    errorMap: () => ({
      message: "Invalid reservation status.",
    }),
  }),
});

/**
 * ==========================================================
 * Cancel Reservation Validation Schema
 * ==========================================================
 */

export const cancelReservationSchema = z.object({
  remarks: z
    .string()
    .trim()
    .max(500, "Remarks cannot exceed 500 characters.")
    .optional(),
});

/**
 * ==========================================================
 * Reservation ID Params Validation Schema
 * ==========================================================
 */

export const reservationIdParamSchema = z.object({
  id: z
    .string()
    .trim()
    .uuid("Invalid Reservation ID."),
});

/**
 * ==========================================================
 * Member ID Params Validation Schema
 * ==========================================================
 */

export const memberIdParamSchema = z.object({
  memberId: z
    .string()
    .trim()
    .uuid("Invalid Member ID."),
});

/**
 * ==========================================================
 * Reservation Search Validation Schema
 * ==========================================================
 */

export const reservationSearchSchema = z.object({
  status: z
    .enum(reservationStatus)
    .optional(),

  page: z
    .string()
    .regex(/^\d+$/)
    .optional(),

  limit: z
    .string()
    .regex(/^\d+$/)
    .optional(),

  sort: z
    .enum(["asc", "desc"])
    .optional(),
});
import { z } from "zod";

/**
 * ==========================================================
 * Payment Methods
 * ==========================================================
 */

const paymentMethods = [
  "CASH",
  "UPI",
  "CARD",
  "ONLINE",
];

/**
 * ==========================================================
 * Create Fine Validation Schema
 * ==========================================================
 */

export const createFineSchema = z.object({
  issueId: z
    .string()
    .trim()
    .uuid("Invalid Issue ID."),
});

/**
 * ==========================================================
 * Pay Fine Validation Schema
 * ==========================================================
 */

export const payFineSchema = z.object({
  paymentMethod: z.enum(paymentMethods, {
    errorMap: () => ({
      message: "Invalid payment method.",
    }),
  }),

  transactionId: z
    .string()
    .trim()
    .max(100, "Transaction ID cannot exceed 100 characters.")
    .optional(),

  remarks: z
    .string()
    .trim()
    .max(500, "Remarks cannot exceed 500 characters.")
    .optional(),
});

/**
 * ==========================================================
 * Fine ID Params Validation Schema
 * ==========================================================
 */

export const fineIdParamSchema = z.object({
  id: z
    .string()
    .trim()
    .uuid("Invalid Fine ID."),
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
 * Fine Search Validation Schema
 * ==========================================================
 */

export const fineSearchSchema = z.object({
  paid: z
    .enum(["true", "false"])
    .optional(),

  paymentMethod: z
    .enum(paymentMethods)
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
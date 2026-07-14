import { z } from "zod";

/**
 * ==========================================================
 * Issue Book Validation Schema
 * ==========================================================
 */

export const issueBookSchema = z.object({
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
 * Return Book Validation Schema
 * ==========================================================
 */

export const returnBookSchema = z.object({
  condition: z.enum(
    ["GOOD", "DAMAGED", "LOST"],
    {
      errorMap: () => ({
        message:
          "Condition must be GOOD, DAMAGED or LOST.",
      }),
    }
  ),

  remarks: z
    .string()
    .trim()
    .max(500, "Remarks cannot exceed 500 characters.")
    .optional(),
});

/**
 * ==========================================================
 * Issue ID Parameter Validation Schema
 * ==========================================================
 */

export const issueIdParamSchema = z.object({
  id: z
    .string()
    .trim()
    .uuid("Invalid Issue ID."),
});

/**
 * ==========================================================
 * Member ID Parameter Validation Schema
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
 * Overdue Query Validation Schema
 * ==========================================================
 */

export const overdueQuerySchema = z.object({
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
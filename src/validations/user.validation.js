import { z } from "zod";

/**
 * ==========================================================
 * Update Profile Validation Schema
 * ==========================================================
 */

export const updateProfileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Full Name must be at least 3 characters")
    .max(100, "Full Name cannot exceed 100 characters")
    .optional(),

  phone: z
    .string()
    .trim()
    .regex(
      /^[6-9]\d{9}$/,
      "Invalid Indian Mobile Number"
    )
    .optional(),

  avatar: z
    .string()
    .trim()
    .url("Invalid Avatar URL")
    .optional(),
});

/**
 * ==========================================================
 * Update User Status Validation Schema
 * ==========================================================
 */

export const updateUserStatusSchema = z.object({
  isActive: z.boolean({
    required_error: "isActive field is required",
    invalid_type_error: "isActive must be true or false",
  }),
});

/**
 * ==========================================================
 * User ID Parameter Validation Schema
 * ==========================================================
 */

export const userIdParamSchema = z.object({
  id: z
    .string()
    .trim()
    .uuid("Invalid User ID"),
});

/**
 * ==========================================================
 * Search User Validation Schema
 * ==========================================================
 */

export const searchUserSchema = z.object({
  search: z
    .string()
    .trim()
    .max(100)
    .optional(),

  role: z
    .enum(["ADMIN", "LIBRARIAN", "STUDENT"])
    .optional(),

  page: z
    .string()
    .regex(/^\d+$/)
    .optional(),

  limit: z
    .string()
    .regex(/^\d+$/)
    .optional(),
});
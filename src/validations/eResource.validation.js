import { z } from "zod";

/**
 * ==========================================================
 * Resource Categories
 * ==========================================================
 */

const categories = [
  "BOOK",
  "NOTES",
  "QUESTION_PAPER",
  "SYLLABUS",
  "ASSIGNMENT",
  "MAGAZINE",
  "JOURNAL",
  "RESEARCH_PAPER",
  "THESIS",
  "OTHER",
];

/**
 * ==========================================================
 * Resource Visibility
 * ==========================================================
 */

const visibility = [
  "PUBLIC",
  "PRIVATE",
];

/**
 * ==========================================================
 * Create E-Resource Validation
 * ==========================================================
 */

export const createEResourceSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title is required.")
    .max(200),

  category: z.enum(categories, {
    errorMap: () => ({
      message: "Invalid category.",
    }),
  }),

  description: z
    .string()
    .trim()
    .max(2000)
    .optional(),

  visibility: z
    .enum(visibility)
    .optional(),

  tags: z
    .array(z.string())
    .optional(),
});

/**
 * ==========================================================
 * Update E-Resource Validation
 * ==========================================================
 */

export const updateEResourceSchema =
  createEResourceSchema.partial();

/**
 * ==========================================================
 * Resource ID Params Validation
 * ==========================================================
 */

export const resourceIdParamSchema = z.object({
  id: z
    .string()
    .trim()
    .uuid("Invalid Resource ID."),
});

/**
 * ==========================================================
 * Search Validation
 * ==========================================================
 */

export const searchEResourceSchema = z.object({
  keyword: z
    .string()
    .trim()
    .optional(),

  category: z
    .enum(categories)
    .optional(),

  visibility: z
    .enum(visibility)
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
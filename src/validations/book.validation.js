import { z } from "zod";

/**
 * ==========================================================
 * Create Book Validation Schema
 * ==========================================================
 */

export const createBookSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Book title must be at least 2 characters.")
    .max(200, "Book title cannot exceed 200 characters."),

  author: z
    .string()
    .trim()
    .min(2, "Author name is required.")
    .max(100),

  isbn: z
    .string()
    .trim()
    .min(10, "ISBN must contain at least 10 characters.")
    .max(20),

  subject: z
    .string()
    .trim()
    .min(2, "Subject is required.")
    .max(100),

  edition: z
    .string()
    .trim()
    .min(1, "Edition is required."),

  publisher: z
    .string()
    .trim()
    .min(2, "Publisher is required."),

  language: z
    .string()
    .trim()
    .default("English")
    .optional(),

  description: z
    .string()
    .trim()
    .max(2000)
    .optional(),

  coverImage: z
    .object({
      publicId: z.string().optional(),
      url: z.string().optional(),
    })
    .optional(),

  shelfLocation: z
    .string()
    .trim()
    .optional(),

  totalCopies: z
    .coerce
    .number({
      required_error: "Total copies is required.",
    })
    .int()
    .positive(),

  availableCopies: z
    .coerce
    .number()
    .int()
    .nonnegative()
    .optional(),

  price: z
    .coerce
    .number()
    .nonnegative()
    .optional(),
});

/**
 * ==========================================================
 * Update Book Validation Schema
 * ==========================================================
 */

export const updateBookSchema = createBookSchema.partial();

/**
 * ==========================================================
 * Book ID Parameter Validation
 * ==========================================================
 */

export const bookIdParamSchema = z.object({
  id: z
    .string()
    .trim()
    .uuid("Invalid Book ID."),
});

/**
 * ==========================================================
 * Search Book Validation
 * ==========================================================
 */

export const searchBookSchema = z.object({
  keyword: z
    .string()
    .trim()
    .optional(),

  subject: z
    .string()
    .trim()
    .optional(),

  author: z
    .string()
    .trim()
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

/**
 * ==========================================================
 * Update Copies Validation
 * ==========================================================
 */

export const updateCopiesSchema = z.object({
  totalCopies: z
    .number()
    .int()
    .positive(),

  availableCopies: z
    .number()
    .int()
    .nonnegative(),
});

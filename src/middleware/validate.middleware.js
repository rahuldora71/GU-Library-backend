import { ZodError } from "zod";
import ApiError from "../utils/ApiError.js";

/**
 * ==========================================================
 * Validation Middleware
 * ==========================================================
 * Validates request body using the provided Zod schema.
 *
 * Usage:
 *
 * router.post(
 *   "/register",
 *   validate(registerSchema),
 *   register
 * );
 * ==========================================================
 */

const validate = (schema) => {
  return async (req, res, next) => {
    try {
      // Validate Request Body
      req.body = await schema.parseAsync(req.body);

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const validationErrors = error.issues.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));

        return next(
          new ApiError(
            400,
            "Validation Failed",
            validationErrors
          )
        );
      }

      next(error);
    }
  };
};

export default validate;

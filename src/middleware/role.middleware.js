import ApiError from "../utils/ApiError.js";

/**
 * ==========================================================
 * Role Authorization Middleware
 * ==========================================================
 * Allows access only to users with the specified roles.
 *
 * Usage:
 *
 * router.post(
 *   "/add-book",
 *   authenticate,
 *   authorize("ADMIN", "LIBRARIAN"),
 *   addBook
 * );
 *
 * ==========================================================
 */

const authorize = (...roles) => {
  return (req, res, next) => {
    /**
     * ==========================================================
     * Check Authentication
     * ==========================================================
     */

    if (!req.user) {
      return next(
        new ApiError(
          401,
          "Authentication required. Please login first."
        )
      );
    }

    /**
     * ==========================================================
     * Check User Role
     * ==========================================================
     */

    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          "You are not authorized to access this resource."
        )
      );
    }

    next();
  };
};

export default authorize;
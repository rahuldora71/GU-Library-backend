import ApiError from "../utils/ApiError.js";

/**
 * ==========================================================
 * Global Error Handling Middleware
 * ==========================================================
 * Handles all application errors in one place.
 * Must be the last middleware in app.js
 * ==========================================================
 */

const errorMiddleware = (err, req, res, next) => {
  let error = { ...err };

  error.message = err.message;

  /**
   * ==========================================================
   * Mongoose Cast Error
   * Invalid MongoDB ObjectId
   * ==========================================================
   */
  if (err.name === "CastError") {
    error = new ApiError(400, "Invalid Resource ID");
  }

  /**
   * ==========================================================
   * Mongoose Duplicate Key Error
   * ==========================================================
   */
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];

    error = new ApiError(
      409,
      `${field} already exists`
    );
  }

  /**
   * ==========================================================
   * Mongoose Validation Error
   * ==========================================================
   */
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((item) => ({
      field: item.path,
      message: item.message,
    }));

    error = new ApiError(
      400,
      "Validation Failed",
      errors
    );
  }

  /**
   * ==========================================================
   * JWT Invalid Token
   * ==========================================================
   */
  if (err.name === "JsonWebTokenError") {
    error = new ApiError(
      401,
      "Invalid Access Token"
    );
  }

  /**
   * ==========================================================
   * JWT Expired Token
   * ==========================================================
   */
  if (err.name === "TokenExpiredError") {
    error = new ApiError(
      401,
      "Access Token Expired"
    );
  }

  /**
   * ==========================================================
   * Default Error Response
   * ==========================================================
   */

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    statusCode,
    message: error.message || "Internal Server Error",
    errors: error.errors || [],
    stack:
      process.env.NODE_ENV === "development"
        ? err.stack
        : undefined,
  });
};

export default errorMiddleware;
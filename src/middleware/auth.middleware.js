import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import userRepository from "../repositories/user.repository.js";

/**
 * ==========================================================
 * Authentication Middleware
 * ==========================================================
 * Verifies JWT Access Token and attaches the authenticated
 * user to the request object.
 *
 * Supported Headers:
 * Authorization: Bearer <access_token>
 * ==========================================================
 */

const authenticate = asyncHandler(async (req, res, next) => {
  let token;

  /**
   * ==========================================================
   * Get Token From Authorization Header
   * ==========================================================
   */

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  /**
   * ==========================================================
   * Token Not Found
   * ==========================================================
   */

  if (!token) {
    throw new ApiError(
      401,
      "Access Denied. Please login to continue."
    );
  }

  /**
 * ==========================================================
 * Verify JWT Token
 * ==========================================================
 */

let decoded;

try {
  decoded = jwt.verify(
    token,
    process.env.JWT_ACCESS_SECRET
  );
} catch (error) {
  throw new ApiError(
    401,
    "Invalid or expired access token."
  );
}

/**
 * ==========================================================
 * Find User
 * ==========================================================
 */

const user = await userRepository.findUserById(decoded.userId);

if (!user) {
  throw new ApiError(401, "User not found.");
}
  /**
   * ==========================================================
   * Check Account Status
   * ==========================================================
   */

  if (!user.isActive) {
    throw new ApiError(
      403,
      "Your account has been deactivated."
    );
  }

  /**
   * ==========================================================
   * Attach User To Request
   * ==========================================================
   */

  req.user = user;

  next();
});

export default authenticate;
import jwt from "jsonwebtoken";

/**
 * ==========================================================
 * Generate Access Token
 * ==========================================================
 * Generates a short-lived JWT Access Token.
 *
 * Payload:
 *  - userId
 *  - email
 *  - role
 *
 * Expiry:
 *  - Configured using JWT_ACCESS_EXPIRES_IN
 * ==========================================================
 */

const generateAccessToken = (user) => {
  return jwt.sign(
    {
      userId: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN,
    }
  );
};

export default generateAccessToken;
import jwt from "jsonwebtoken";

/**
 * ==========================================================
 * Generate Refresh Token
 * ==========================================================
 * Generates a long-lived JWT Refresh Token.
 *
 * Payload:
 *  - userId
 *
 * Expiry:
 *  - Configured using JWT_REFRESH_EXPIRES_IN
 *
 * Note:
 *  - Refresh Token is stored in the database.
 *  - Used to generate new Access Tokens.
 * ==========================================================
 */

const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
    }
  );
};

export default generateRefreshToken;
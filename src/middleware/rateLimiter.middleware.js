import rateLimit from "express-rate-limit";

/**
 * ==========================================================
 * Global API Rate Limiter
 * ==========================================================
 * Limits the number of requests from a single IP.
 * This middleware is applied to all API routes.
 * ==========================================================
 */

export const apiRateLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,

  max: Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

/**
 * ==========================================================
 * Authentication Rate Limiter
 * ==========================================================
 * Prevents brute-force attacks on login/register endpoints.
 * ==========================================================
 */

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: 5,

  standardHeaders: true,

  legacyHeaders: false,

  skipSuccessfulRequests: true,

  message: {
    success: false,
    message:
      "Too many authentication attempts. Please try again after 15 minutes.",
  },
});

/**
 * ==========================================================
 * Password Reset Rate Limiter
 * ==========================================================
 */

export const passwordResetRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,

  max: 3,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,
    message:
      "Too many password reset requests. Please try again after 1 hour.",
  },
});
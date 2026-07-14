import authService from "../services/auth.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/**
 * ==========================================================
 * Cookie Options
 * ==========================================================
 */

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 Days
};

/**
 * ==========================================================
 * Register User
 * ==========================================================
 * POST /api/v1/auth/register
 */

export const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);

  res
    .status(201)
    .cookie("refreshToken", result.refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        201,
        "User registered successfully.",
        {
          user: result.user,
          accessToken: result.accessToken,
        }
      )
    );
});

/**
 * ==========================================================
 * Login User
 * ==========================================================
 * POST /api/v1/auth/login
 */

export const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);

  res
    .status(200)
    .cookie("refreshToken", result.refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        200,
        "Login successful.",
        {
          user: result.user,
          accessToken: result.accessToken,
        }
      )
    );
});

/**
 * ==========================================================
 * Refresh Access Token
 * ==========================================================
 * POST /api/v1/auth/refresh-token
 */

export const refreshAccessToken = asyncHandler(async (req, res) => {
  const refreshToken =
    req.cookies.refreshToken || req.body.refreshToken;

  const result = await authService.refreshAccessToken(refreshToken);

  res.status(200).json(
    new ApiResponse(
      200,
      "Access token generated successfully.",
      result
    )
  );
});

/**
 * ==========================================================
 * Logout User
 * ==========================================================
 * POST /api/v1/auth/logout
 */

export const logout = asyncHandler(async (req, res) => {
  await authService.logout(req.user._id);

  res.clearCookie("refreshToken", cookieOptions);

  res.status(200).json(
    new ApiResponse(
      200,
      "Logout successful."
    )
  );
});

/**
 * ==========================================================
 * Get Logged In User
 * ==========================================================
 * GET /api/v1/auth/me
 */

export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user._id);

  res.status(200).json(
    new ApiResponse(
      200,
      "User fetched successfully.",
      user
    )
  );
});

/**
 * ==========================================================
 * Change Password
 * ==========================================================
 * PATCH /api/v1/auth/change-password
 */

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  await authService.changePassword(
    req.user._id,
    currentPassword,
    newPassword
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Password changed successfully."
    )
  );
});
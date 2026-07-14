import userService from "../services/user.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/**
 * ==========================================================
 * Get All Users
 * ==========================================================
 * GET /api/v1/users
 */

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await userService.getAllUsers();

  res.status(200).json(
    new ApiResponse(
      200,
      "Users fetched successfully.",
      users
    )
  );
});

/**
 * ==========================================================
 * Get User By User ID
 * ==========================================================
 * GET /api/v1/users/:id
 */

export const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);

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
 * Get Logged In User Profile
 * ==========================================================
 * GET /api/v1/users/profile
 */

export const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.user.userId);

  res.status(200).json(
    new ApiResponse(
      200,
      "Profile fetched successfully.",
      user
    )
  );
});

/**
 * ==========================================================
 * Update Logged In User Profile
 * ==========================================================
 * PATCH /api/v1/users/profile
 */

export const updateProfile = asyncHandler(async (req, res) => {
  const updatedUser = await userService.updateProfile(
    req.user._id,
    req.body
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Profile updated successfully.",
      updatedUser
    )
  );
});

/**
 * ==========================================================
 * Activate / Deactivate User
 * ==========================================================
 * PATCH /api/v1/users/:id/status
 */

export const updateUserStatus = asyncHandler(async (req, res) => {
  const updatedUser = await userService.updateUserStatus(
    req.params.id,
    req.body.isActive
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "User status updated successfully.",
      updatedUser
    )
  );
});

/**
 * ==========================================================
 * Delete User
 * ==========================================================
 * DELETE /api/v1/users/:id
 */

export const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUser(req.params.id);

  res.status(200).json(
    new ApiResponse(
      200,
      "User deleted successfully."
    )
  );
});
import userRepository from "../repositories/user.repository.js";

import ApiError from "../utils/ApiError.js";

/**
 * ==========================================================
 * Get All Users
 * ==========================================================
 */

const getAllUsers = async () => {
  return await userRepository.getAllUsers();
};

/**
 * ==========================================================
 * Get User By User ID
 * ==========================================================
 */

const getUserById = async (userId) => {
  const user = await userRepository.findUserByUserId(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user;
};

/**
 * ==========================================================
 * Update User Profile
 * ==========================================================
 */

const updateProfile = async (loggedInUserId, updateData) => {
  const user = await userRepository.findUserById(loggedInUserId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const updatedUser = await userRepository.updateUserById(
    loggedInUserId,
    {
      fullName: updateData.fullName,
      phone: updateData.phone,
      avatar: updateData.avatar,
    }
  );

  return updatedUser;
};

/**
 * ==========================================================
 * Activate / Deactivate User
 * ==========================================================
 */

const updateUserStatus = async (userId, isActive) => {
  const user = await userRepository.findUserByUserId(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return await userRepository.updateUserById(user._id, {
    isActive,
  });
};

/**
 * ==========================================================
 * Delete User
 * ==========================================================
 */

const deleteUser = async (userId) => {
  const user = await userRepository.findUserByUserId(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  await userRepository.deleteUser(user._id);

  return true;
};

/**
 * ==========================================================
 * Export User Service
 * ==========================================================
 */

export default {
  getAllUsers,
  getUserById,
  updateProfile,
  updateUserStatus,
  deleteUser,
};
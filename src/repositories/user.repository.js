import User from "../models/User.js";

/**
 * ==========================================================
 * User Repository
 * ==========================================================
 * Handles all database operations related to User.
 * Controllers and Services should never directly access
 * the User model.
 * ==========================================================
 */

/**
 * Create User
 */
const createUser = async (userData) => {
  return await User.create(userData);
};

/**
 * Find User By Email
 */
const findUserByEmail = async (email) => {
  return await User.findOne({
    email: email.toLowerCase(),
  }).select("+password +refreshToken");
};

/**
 * Find User By ID
 */
const findUserById = async (id) => {
  return await User.findById(id).select("+refreshToken");
};

/**
 * Find User By UUID
 */
const findUserByUserId = async (userId) => {
  return await User.findOne({ userId });
};

/**
 * Find User By Membership ID
 */
const findUserByMembershipId = async (membershipId) => {
  return await User.findOne({ membershipId });
};

/**
 * Find User By Employee ID
 */
const findUserByEmployeeId = async (employeeId) => {
  return await User.findOne({ employeeId });
};

/**
 * Find User By Refresh Token
 */
const findUserByRefreshToken = async (refreshToken) => {
  return await User.findOne({ refreshToken }).select(
    "+password +refreshToken"
  );
};

/**
 * Get All Users
 */
const getAllUsers = async (filter = {}) => {
  return await User.find(filter);
};

/**
 * Update User By ID
 */
const updateUserById = async (id, updateData) => {
  return await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};

/**
 * Save Refresh Token
 */
const saveRefreshToken = async (id, refreshToken) => {
  return await User.findByIdAndUpdate(
    id,
    {
      refreshToken,
    },
    {
      new: true,
    }
  );
};

/**
 * Remove Refresh Token
 */
const removeRefreshToken = async (id) => {
  return await User.findByIdAndUpdate(
    id,
    {
      refreshToken: "",
    },
    {
      new: true,
    }
  );
};

/**
 * Delete User
 */
const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

/**
 * Export Repository
 */
export default {
  createUser,
  findUserByEmail,
  findUserById,
  findUserByUserId,
  findUserByMembershipId,
  findUserByEmployeeId,
  findUserByRefreshToken,
  getAllUsers,
  updateUserById,
  saveRefreshToken,
  removeRefreshToken,
  deleteUser,
};
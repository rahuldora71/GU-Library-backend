import jwt from "jsonwebtoken";

import User from "../models/User.js";
import userRepository from "../repositories/user.repository.js";

import ApiError from "../utils/ApiError.js";
import generateAccessToken from "../utils/generateAccessToken.js";
import generateRefreshToken from "../utils/generateRefreshToken.js";

/**
 * ==========================================================
 * Register User
 * ==========================================================
 */

const register = async (userData) => {
  const {
    fullName,
    email,
    password,
    role,
    membershipId,
    employeeId,
    phone,
  } = userData;

  // Check Existing User
  const existingUser = await userRepository.findUserByEmail(email);

  if (existingUser) {
    throw new ApiError(409, "Email already registered.");
  }

  // Create User
  const user = await userRepository.createUser({
    fullName,
    email,
    password,
    role,
    membershipId,
    employeeId,
    phone,
  });

  // Generate Tokens
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // Save Refresh Token
  await userRepository.saveRefreshToken(user._id, refreshToken);

  // Return Updated User
  const savedUser = await userRepository.findUserById(user._id);

  return {
    user: savedUser,
    accessToken,
    refreshToken,
  };
};

/**
 * ==========================================================
 * Login User
 * ==========================================================
 */

const login = async ({ email, password }) => {
  const user = await userRepository.findUserByEmail(email);

  if (!user) {
    throw new ApiError(401, "Invalid Email or Password.");
  }

  // Check Active Status
  if (!user.isActive) {
    throw new ApiError(403, "Your account has been deactivated.");
  }

  // Compare Password
  const isPasswordMatched = await user.comparePassword(password);

  if (!isPasswordMatched) {
    throw new ApiError(401, "Invalid Email or Password.");
  }

  // Generate Tokens
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // Update User
  user.refreshToken = refreshToken;
  user.lastLogin = new Date();

  await user.save();

  return {
    user,
    accessToken,
    refreshToken,
  };
};

/**
 * ==========================================================
 * Refresh Access Token
 * ==========================================================
 */

const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(401, "Refresh Token is required.");
  }

  let decoded;

  try {
    decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );
  } catch (error) {
    throw new ApiError(401, "Invalid Refresh Token.");
  }

  const user = await userRepository.findUserById(decoded.userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  if (user.refreshToken !== refreshToken) {
    throw new ApiError(401, "Refresh Token mismatch.");
  }

  const newAccessToken = generateAccessToken(user);

  return {
    accessToken: newAccessToken,
  };
};

/**
 * ==========================================================
 * Logout User
 * ==========================================================
 */

const logout = async (userId) => {
  await userRepository.removeRefreshToken(userId);

  return true;
};

/**
 * ==========================================================
 * Get Current User
 * ==========================================================
 */

const getCurrentUser = async (userId) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user;
};

/**
 * ==========================================================
 * Change Password
 * ==========================================================
 */

const changePassword = async (
  userId,
  currentPassword,
  newPassword
) => {
  const user = await User.findById(userId).select("+password");

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const isMatched = await user.comparePassword(currentPassword);

  if (!isMatched) {
    throw new ApiError(400, "Current Password is incorrect.");
  }

  user.password = newPassword;
  user.passwordChangedAt = new Date();
  user.refreshToken = "";

  await user.save();

  return true;
};

export default {
  register,
  login,
  refreshAccessToken,
  logout,
  getCurrentUser,
  changePassword,
};
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import validator from "validator";
import { v4 as uuidv4 } from "uuid";
import { ROLES } from "../constants/roles.js";

/**
 * ==========================================================
 * User Schema
 * ==========================================================
 */

const userSchema = new mongoose.Schema(
  {
    /**
     * Custom UUID
     */
    userId: {
      type: String,
      default: uuidv4,
      unique: true,
      immutable: true,
      index: true,
    },

    /**
     * Full Name
     */
    fullName: {
      type: String,
      required: [true, "Full Name is required"],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    /**
     * Email
     */
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      validate: [validator.isEmail, "Invalid Email"],
      index: true,
    },

    /**
     * Password
     */
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
      select: false,
    },

    /**
     * Role
     */
    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.STUDENT,
      index: true,
    },

    /**
     * Membership ID
     * (For Students)
     */
    membershipId: {
      type: String,
      default: null,
      trim: true,
    },

    /**
     * Employee ID
     * (For Librarian/Admin)
     */
    employeeId: {
      type: String,
      default: null,
      trim: true,
    },

    /**
     * Phone Number
     */
    phone: {
      type: String,
      default: "",
      trim: true,
    },

    /**
     * Profile Image
     */
    avatar: {
      type: String,
      default: "",
    },

    /**
     * Refresh Token
     */
    refreshToken: {
      type: String,
      default: "",
      select: false,
    },

    /**
     * Account Status
     */
    isActive: {
      type: Boolean,
      default: true,
    },

    /**
     * Email Verification
     */
    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    /**
     * Last Login
     */
    lastLogin: {
      type: Date,
      default: null,
    },

    /**
     * Password Changed At
     */
    passwordChangedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/**
 * ==========================================================
 * Hash Password Before Saving
 * ==========================================================
 */

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const saltRounds =
    Number(process.env.BCRYPT_SALT_ROUNDS) || 10;

  const salt = await bcrypt.genSalt(saltRounds);

  this.password = await bcrypt.hash(this.password, salt);

  next();
});

/**
 * ==========================================================
 * Compare Password
 * ==========================================================
 */

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

/**
 * ==========================================================
 * Update Password Changed Time
 * ==========================================================
 */

userSchema.methods.updatePasswordChangedAt = function () {
  this.passwordChangedAt = new Date();
};

/**
 * ==========================================================
 * Remove Sensitive Fields
 * ==========================================================
 */

userSchema.methods.toJSON = function () {
  const user = this.toObject();

  delete user.password;
  delete user.refreshToken;

  return user;
};

/**
 * ==========================================================
 * Database Indexes
 * ==========================================================
 */

userSchema.index({ membershipId: 1 });

/**
 * ==========================================================
 * Export Model
 * ==========================================================
 */

const User = mongoose.model("User", userSchema);

export default User;

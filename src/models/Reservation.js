import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

/**
 * ==========================================================
 * Reservation Schema
 * ==========================================================
 */

const reservationSchema = new mongoose.Schema(
  {
    /**
     * Custom Reservation ID
     */
    reservationId: {
      type: String,
      default: uuidv4,
      unique: true,
      immutable: true,
      index: true,
    },

    /**
     * Member Reference
     */
    memberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    /**
     * Book Reference
     */
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
      index: true,
    },

    /**
     * Reservation Date
     */
    reservedAt: {
      type: Date,
      default: Date.now,
    },

    /**
     * Reservation Status
     */
    status: {
      type: String,
      enum: [
        "PENDING",
        "READY_FOR_PICKUP",
        "FULFILLED",
        "CANCELLED",
        "EXPIRED",
      ],
      default: "PENDING",
      index: true,
    },

    /**
     * Notification Status
     */
    notified: {
      type: Boolean,
      default: false,
    },

    /**
     * Notification Date
     */
    notifiedAt: {
      type: Date,
      default: null,
    },

    /**
     * Expiry Date
     */
    expiresAt: {
      type: Date,
      default: null,
    },

    /**
     * Additional Remarks
     */
    remarks: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/**
 * ==========================================================
 * Database Indexes
 * ==========================================================
 */

reservationSchema.index({
  memberId: 1,
  bookId: 1,
  status: 1,
});

/**
 * ==========================================================
 * Export Model
 * ==========================================================
 */

const Reservation = mongoose.model(
  "Reservation",
  reservationSchema
);

export default Reservation;

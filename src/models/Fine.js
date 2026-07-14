import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

/**
 * ==========================================================
 * Fine Schema
 * ==========================================================
 */

const fineSchema = new mongoose.Schema(
  {
    /**
     * Custom Fine ID
     */
    fineId: {
      type: String,
      default: uuidv4,
      unique: true,
      immutable: true,
      index: true,
    },

    /**
     * Issue Reference
     */
    issueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue",
      required: true,
      unique: true,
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
     * Number of Overdue Days
     */
    daysOverdue: {
      type: Number,
      required: true,
      min: 0,
    },

    /**
     * Fine Amount
     */
    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    /**
     * Payment Status
     */
    paid: {
      type: Boolean,
      default: false,
      index: true,
    },

    /**
     * Payment Date
     */
    paidAt: {
      type: Date,
      default: null,
    },

    /**
     * Payment Method
     */
    paymentMethod: {
      type: String,
      enum: [
        "CASH",
        "UPI",
        "CARD",
        "ONLINE",
      ],
      default: null,
    },

    /**
     * Transaction ID
     */
    transactionId: {
      type: String,
      default: "",
      trim: true,
    },

    /**
     * Remarks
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

fineSchema.index({ createdAt: -1 });

/**
 * ==========================================================
 * Export Model
 * ==========================================================
 */

const Fine = mongoose.model("Fine", fineSchema);

export default Fine;

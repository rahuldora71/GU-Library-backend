import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

/**
 * ==========================================================
 * Issue Schema
 * ==========================================================
 */

const issueSchema = new mongoose.Schema(
  {
    /**
     * Custom Issue ID
     */
    issueId: {
      type: String,
      default: uuidv4,
      unique: true,
      immutable: true,
      index: true,
    },

    /**
     * Student/User Reference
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
     * Librarian Reference
     */
    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    /**
     * Issue Date
     */
    issuedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },

    /**
     * Due Date
     */
    dueDate: {
      type: Date,
      required: true,
    },

    /**
     * Return Date
     */
    returnedAt: {
      type: Date,
      default: null,
    },

    /**
     * Book Condition During Return
     */
    condition: {
      type: String,
      enum: [
        "GOOD",
        "DAMAGED",
        "LOST",
      ],
      default: "GOOD",
    },

    /**
     * Issue Status
     */
    status: {
      type: String,
      enum: [
        "ISSUED",
        "RETURNED",
        "OVERDUE",
      ],
      default: "ISSUED",
      index: true,
    },

    /**
     * Fine Amount
     */
    fineAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    /**
     * Fine Paid
     */
    finePaid: {
      type: Boolean,
      default: false,
    },

    /**
     * Notes
     */
    remarks: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/**
 * ==========================================================
 * Check Overdue Before Saving
 * ==========================================================
 */

issueSchema.pre("save", function (next) {
  if (
    !this.returnedAt &&
    this.dueDate < new Date()
  ) {
    this.status = "OVERDUE";
  }

  next();
});

/**
 * ==========================================================
 * Database Indexes
 * ==========================================================
 */

issueSchema.index({ dueDate: 1 });

/**
 * ==========================================================
 * Export Model
 * ==========================================================
 */

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;

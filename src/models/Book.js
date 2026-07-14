import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

/**
 * ==========================================================
 * Book Schema
 * ==========================================================
 */

const bookSchema = new mongoose.Schema(
  {
    /**
     * Custom Book ID
     */
    bookId: {
      type: String,
      default: uuidv4,
      unique: true,
      immutable: true,
      index: true,
    },

    /**
     * Book Title
     */
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
      maxlength: 200,
      index: true,
    },

    /**
     * Author
     */
    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
      maxlength: 100,
      index: true,
    },

    /**
     * ISBN
     */
    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      trim: true,
      index: true,
    },

    /**
     * Subject
     */
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      index: true,
    },

    /**
     * Edition
     */
    edition: {
      type: String,
      required: [true, "Edition is required"],
      trim: true,
    },

    /**
     * Publisher
     */
    publisher: {
      type: String,
      required: [true, "Publisher is required"],
      trim: true,
    },

    /**
     * Language
     */
    language: {
      type: String,
      default: "English",
      trim: true,
    },

    /**
     * Description
     */
    description: {
      type: String,
      default: "",
      maxlength: 2000,
      trim: true,
    },

    /**
     * Book Cover Image (Cloudinary)
     */
    coverImage: {
      publicId: {
        type: String,
        default: "",
      },

      url: {
        type: String,
        default: "",
      },
    },

    /**
     * Shelf Location
     */
    shelfLocation: {
      type: String,
      default: "",
      trim: true,
    },

    /**
     * Total Copies
     */
    totalCopies: {
      type: Number,
      required: true,
      min: 1,
    },

    /**
     * Available Copies
     */
    availableCopies: {
      type: Number,
      required: true,
      min: 0,
    },

    /**
     * Price
     */
    price: {
      type: Number,
      default: 0,
      min: 0,
    },

    /**
     * Status
     */
    status: {
      type: String,
      enum: [
        "AVAILABLE",
        "OUT_OF_STOCK",
        "ARCHIVED",
      ],
      default: "AVAILABLE",
      index: true,
    },

    /**
     * Active Status
     */
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/**
 * ==========================================================
 * Pre Save Hook
 * ==========================================================
 */

bookSchema.pre("save", function (next) {
  if (this.availableCopies > this.totalCopies) {
    this.availableCopies = this.totalCopies;
  }

  this.status =
    this.availableCopies === 0
      ? "OUT_OF_STOCK"
      : "AVAILABLE";

  next();
});

/**
 * ==========================================================
 * Text Search Index
 * ==========================================================
 */

bookSchema.index({
  title: "text",
  author: "text",
  subject: "text",
  publisher: "text",
});

/**
 * ==========================================================
 * Other Indexes
 * ==========================================================
 */

/**
 * ==========================================================
 * Export Model
 * ==========================================================
 */

const Book = mongoose.model("Book", bookSchema);

export default Book;

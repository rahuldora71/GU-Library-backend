import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

/**
 * ==========================================================
 * E-Resource Schema
 * ==========================================================
 */

const eResourceSchema = new mongoose.Schema(
  {
    /**
     * Custom Resource ID
     */
    resourceId: {
      type: String,
      default: uuidv4,
      unique: true,
      immutable: true,
      index: true,
    },

    /**
     * Resource Title
     */
    title: {
      type: String,
      required: [true, "Title is required."],
      trim: true,
      maxlength: 200,
      index: true,
    },

    /**
     * Category
     */
    category: {
      type: String,
      required: [true, "Category is required."],
      trim: true,
      index: true,
    },

    /**
     * Description
     */
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },

    /**
     * Uploaded By
     */
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    /**
     * Cloudinary File Details
     */
    file: {
      publicId: {
        type: String,
        required: true,
      },

      url: {
        type: String,
        required: true,
      },

      originalName: {
        type: String,
        required: true,
      },

      format: {
        type: String,
        required: true,
      },

      resourceType: {
        type: String,
        required: true,
      },

      size: {
        type: Number,
        required: true,
      },
    },

    /**
     * Download Count
     */
    downloadCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    /**
     * Visibility
     */
    visibility: {
      type: String,
      enum: [
        "PUBLIC",
        "PRIVATE",
      ],
      default: "PUBLIC",
    },

    /**
     * Status
     */
    status: {
      type: String,
      enum: [
        "ACTIVE",
        "INACTIVE",
      ],
      default: "ACTIVE",
      index: true,
    },

    /**
     * Tags
     */
    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    /**
     * Version
     */
    version: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/**
 * ==========================================================
 * Text Search Index
 * ==========================================================
 */

eResourceSchema.index({
  title: "text",
  category: "text",
  description: "text",
  tags: "text",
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

const EResource = mongoose.model(
  "EResource",
  eResourceSchema
);

export default EResource;

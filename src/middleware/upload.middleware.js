import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";

import cloudinary from "../config/cloudinary.js";
import ApiError from "../utils/ApiError.js";

/**
 * ==========================================================
 * Cloudinary Storage Configuration
 * ==========================================================
 */

const storage = new CloudinaryStorage({
  cloudinary,

  params: async (req, file) => {
    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      throw new ApiError(
        503,
        "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to .env, or send the request without a file."
      );
    }

    let folder = "library-management/others";
    let resource_type = "auto";

    /**
     * Upload Folder Based On Route
     */

    if (req.baseUrl.includes("/books")) {
      folder = "library-management/books";
      resource_type = "image";
    }

    if (req.baseUrl.includes("/resources")) {
      folder = "library-management/e-resources";
      resource_type = "auto";
    }

    if (req.baseUrl.includes("/users")) {
      folder = "library-management/profile";
      resource_type = "image";
    }

    return {
      folder,
      resource_type,
      allowed_formats: [
        "jpg",
        "jpeg",
        "png",
        "webp",
        "pdf",
        "doc",
        "docx",
        "ppt",
        "pptx",
        "xls",
        "xlsx",
        "zip",
        "epub",
      ],

      public_id: `${Date.now()}-${file.originalname
        .split(".")[0]
        .replace(/\s+/g, "-")}`,
    };
  },
});

/**
 * ==========================================================
 * File Filter
 * ==========================================================
 */

const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    // Images
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",

    // PDF
    "application/pdf",

    // Word
    "application/msword",

    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

    // PowerPoint
    "application/vnd.ms-powerpoint",

    "application/vnd.openxmlformats-officedocument.presentationml.presentation",

    // Excel
    "application/vnd.ms-excel",

    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",

    // ZIP
    "application/zip",

    "application/x-zip-compressed",

    // EPUB
    "application/epub+zip",
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Unsupported file type. Only Images, PDF, DOC, DOCX, PPT, XLSX, ZIP and EPUB files are allowed."
      ),
      false
    );
  }
};

/**
 * ==========================================================
 * Multer Upload Configuration
 * ==========================================================
 */

const upload = multer({
  storage,

  fileFilter,

  limits: {
    fileSize:
      Number(process.env.MAX_FILE_SIZE) ||
      10 * 1024 * 1024,
  },
});

const handleUpload = (fieldName) => {
  return (req, res, next) => {
    upload.single(fieldName)(req, res, (error) => {
      if (!error) {
        return next();
      }

      if (error instanceof multer.MulterError) {
        return next(
          new ApiError(
            400,
            error.code === "LIMIT_FILE_SIZE"
              ? "File is too large."
              : error.message
          )
        );
      }

      return next(
        error.statusCode
          ? error
          : new ApiError(
              500,
              error.message || "File upload failed."
            )
      );
    });
  };
};

/**
 * ==========================================================
 * Upload Middlewares
 * ==========================================================
 */

export const uploadBookCover = handleUpload("coverImage");

export const uploadProfileImage = handleUpload("avatar");

export const uploadEResource = handleUpload("file");

/**
 * ==========================================================
 * Export Upload
 * ==========================================================
 */

export default upload;

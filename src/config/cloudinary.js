import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();
/**
 * ==========================================================
 * Cloudinary Configuration
 * ==========================================================
 * This configuration initializes the Cloudinary SDK.
 * It is used for uploading images, PDFs, documents,
 * and other resources.
 * ==========================================================
 */

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

/**
 * ==========================================================
 * Upload File
 * ==========================================================
 * @param {String} filePath
 * @param {String} folder
 * @param {String} resourceType
 * ==========================================================
 */

export const uploadToCloudinary = async (
  filePath,
  folder,
  resourceType = "auto"
) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: resourceType,
      overwrite: false,
      use_filename: true,
      unique_filename: true,
    });

    return {
      publicId: result.public_id,
      url: result.secure_url,
      format: result.format,
      bytes: result.bytes,
      resourceType: result.resource_type,
      originalFilename: result.original_filename,
    };
  } catch (error) {
    throw error; 
  }
};

/**
 * ==========================================================
 * Delete File
 * ==========================================================
 * @param {String} publicId
 * @param {String} resourceType
 * ==========================================================
 */

export const deleteFromCloudinary = async (
  publicId,
  resourceType = "image"
) => {
  return await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};

/**
 * ==========================================================
 * Export Cloudinary
 * ==========================================================
 */

export default cloudinary;
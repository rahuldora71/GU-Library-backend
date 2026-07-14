import EResource from "../models/EResource.js";

/**
 * ==========================================================
 * E-Resource Repository
 * ==========================================================
 * Handles all database operations related to E-Resources.
 * ==========================================================
 */

/**
 * Create Resource
 */

const createResource = async (resourceData) => {
  return await EResource.create(resourceData);
};

/**
 * Get All Resources
 */

const getAllResources = async (filter = {}) => {
  return await EResource.find(filter)
    .populate("uploadedBy", "fullName email role")
    .sort({ createdAt: -1 });
};

/**
 * Find Resource By MongoDB ID
 */

const findResourceById = async (id) => {
  return await EResource.findById(id).populate(
    "uploadedBy",
    "fullName email role"
  );
};

/**
 * Find Resource By Resource ID
 */

const findResourceByResourceId = async (resourceId) => {
  return await EResource.findOne({
    resourceId,
  }).populate(
    "uploadedBy",
    "fullName email role"
  );
};

/**
 * Search Resources
 */

const searchResources = async (keyword) => {
  return await EResource.find({
    $text: {
      $search: keyword,
    },
  }).populate("uploadedBy", "fullName");
};

/**
 * Update Resource
 */

const updateResource = async (
  id,
  updateData
) => {
  return await EResource.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Increment Download Count
 */

const incrementDownloadCount = async (id) => {
  return await EResource.findByIdAndUpdate(
    id,
    {
      $inc: {
        downloadCount: 1,
      },
    },
    {
      new: true,
    }
  );
};

/**
 * Update Resource File
 */

const updateResourceFile = async (
  id,
  file
) => {
  return await EResource.findByIdAndUpdate(
    id,
    {
      file,
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Delete Resource
 */

const deleteResource = async (id) => {
  return await EResource.findByIdAndDelete(id);
};

/**
 * ==========================================================
 * Export Repository
 * ==========================================================
 */

export default {
  createResource,
  getAllResources,
  findResourceById,
  findResourceByResourceId,
  searchResources,
  updateResource,
  incrementDownloadCount,
  updateResourceFile,
  deleteResource,
};
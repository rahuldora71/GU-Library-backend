import eResourceRepository from "../repositories/eResource.repository.js";

import ApiError from "../utils/ApiError.js";

import {
  deleteFromCloudinary,
} from "../config/cloudinary.js";

/**
 * ==========================================================
 * Create E-Resource
 * ==========================================================
 */

const createResource = async (resourceData) => {
  return await eResourceRepository.createResource(
    resourceData
  );
};

/**
 * ==========================================================
 * Get All Resources
 * ==========================================================
 */

const getAllResources = async () => {
  return await eResourceRepository.getAllResources({
    status: "ACTIVE",
  });
};

/**
 * ==========================================================
 * Get Resource By Resource ID
 * ==========================================================
 */

const getResourceById = async (
  resourceId
) => {
  const resource =
    await eResourceRepository.findResourceByResourceId(
      resourceId
    );

  if (!resource) {
    throw new ApiError(
      404,
      "Resource not found."
    );
  }

  return resource;
};

/**
 * ==========================================================
 * Search Resources
 * ==========================================================
 */

const searchResources = async (
  keyword
) => {
  return await eResourceRepository.searchResources(
    keyword
  );
};

/**
 * ==========================================================
 * Update Resource
 * ==========================================================
 */

const updateResource = async (
  resourceId,
  updateData
) => {
  const resource =
    await eResourceRepository.findResourceByResourceId(
      resourceId
    );

  if (!resource) {
    throw new ApiError(
      404,
      "Resource not found."
    );
  }

  /**
   * Delete Previous File
   */

  if (
    updateData.file &&
    resource.file?.publicId
  ) {
    await deleteFromCloudinary(
      resource.file.publicId,
      resource.file.resourceType
    );
  }

  return await eResourceRepository.updateResource(
    resource._id,
    updateData
  );
};

/**
 * ==========================================================
 * Download Resource
 * ==========================================================
 */

const downloadResource = async (
  resourceId
) => {
  const resource =
    await eResourceRepository.findResourceByResourceId(
      resourceId
    );

  if (!resource) {
    throw new ApiError(
      404,
      "Resource not found."
    );
  }

  await eResourceRepository.incrementDownloadCount(
    resource._id
  );

  return resource;
};

/**
 * ==========================================================
 * Delete Resource
 * ==========================================================
 */

const deleteResource = async (
  resourceId
) => {
  const resource =
    await eResourceRepository.findResourceByResourceId(
      resourceId
    );

  if (!resource) {
    throw new ApiError(
      404,
      "Resource not found."
    );
  }

  /**
   * Delete Cloudinary File
   */

  if (resource.file?.publicId) {
    await deleteFromCloudinary(
      resource.file.publicId,
      resource.file.resourceType
    );
  }

  await eResourceRepository.deleteResource(
    resource._id
  );

  return true;
};

/**
 * ==========================================================
 * Export Service
 * ==========================================================
 */

export default {
  createResource,
  getAllResources,
  getResourceById,
  searchResources,
  updateResource,
  downloadResource,
  deleteResource,
};
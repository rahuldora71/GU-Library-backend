import eResourceService from "../services/eResource.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/**
 * ==========================================================
 * Create E-Resource
 * ==========================================================
 * POST /api/v1/resources
 */

export const createResource = asyncHandler(async (req, res) => {
  if (req.file) {
    req.body.file = {
      publicId: req.file.filename,
      url: req.file.path,
      originalName: req.file.originalname,
      format: req.file.format || req.file.mimetype,
      resourceType: req.file.resource_type || "auto",
      size: req.file.size,
    };
  }

  req.body.uploadedBy = req.user._id;

  const resource = await eResourceService.createResource(
    req.body
  );

  res.status(201).json(
    new ApiResponse(
      201,
      "E-Resource uploaded successfully.",
      resource
    )
  );
});

/**
 * ==========================================================
 * Get All Resources
 * ==========================================================
 * GET /api/v1/resources
 */

export const getAllResources = asyncHandler(async (req, res) => {
  const resources =
    await eResourceService.getAllResources();

  res.status(200).json(
    new ApiResponse(
      200,
      "Resources fetched successfully.",
      resources
    )
  );
});

/**
 * ==========================================================
 * Get Resource By ID
 * ==========================================================
 * GET /api/v1/resources/:id
 */

export const getResourceById = asyncHandler(async (req, res) => {
  const resource =
    await eResourceService.getResourceById(
      req.params.id
    );

  res.status(200).json(
    new ApiResponse(
      200,
      "Resource fetched successfully.",
      resource
    )
  );
});

/**
 * ==========================================================
 * Search Resources
 * ==========================================================
 * GET /api/v1/resources/search
 */

export const searchResources = asyncHandler(async (req, res) => {
  const keyword = req.query.keyword || "";

  const resources =
    await eResourceService.searchResources(keyword);

  res.status(200).json(
    new ApiResponse(
      200,
      "Resources fetched successfully.",
      resources
    )
  );
});

/**
 * ==========================================================
 * Update Resource
 * ==========================================================
 * PATCH /api/v1/resources/:id
 */

export const updateResource = asyncHandler(async (req, res) => {
  if (req.file) {
    req.body.file = {
      publicId: req.file.filename,
      url: req.file.path,
      originalName: req.file.originalname,
      format: req.file.format || req.file.mimetype,
      resourceType: req.file.resource_type || "auto",
      size: req.file.size,
    };
  }

  const resource =
    await eResourceService.updateResource(
      req.params.id,
      req.body
    );

  res.status(200).json(
    new ApiResponse(
      200,
      "Resource updated successfully.",
      resource
    )
  );
});

/**
 * ==========================================================
 * Download Resource
 * ==========================================================
 * GET /api/v1/resources/:id/download
 */

export const downloadResource = asyncHandler(async (req, res) => {
  const resource =
    await eResourceService.downloadResource(
      req.params.id
    );

  res.status(200).json(
    new ApiResponse(
      200,
      "Resource downloaded successfully.",
      resource
    )
  );
});

/**
 * ==========================================================
 * Delete Resource
 * ==========================================================
 * DELETE /api/v1/resources/:id
 */

export const deleteResource = asyncHandler(async (req, res) => {
  await eResourceService.deleteResource(
    req.params.id
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Resource deleted successfully."
    )
  );
});
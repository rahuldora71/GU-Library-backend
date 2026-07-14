import express from "express";

import {
  createResource,
  getAllResources,
  getResourceById,
  searchResources,
  updateResource,
  downloadResource,
  deleteResource,
} from "../controllers/eResource.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import validate from "../middleware/validate.middleware.js";
import { uploadEResource } from "../middleware/upload.middleware.js";

import { ROLES } from "../constants/roles.js";

import {
  createEResourceSchema,
  updateEResourceSchema,
} from "../validations/eResource.validation.js";

/**
 * ==========================================================
 * Express Router
 * ==========================================================
 */

const router = express.Router();

/**
 * ==========================================================
 * Public Routes
 * ==========================================================
 */

/**
 * Search Resources
 * GET /api/v1/resources/search
 */

router.get("/search", searchResources);

/**
 * Get All Resources
 * GET /api/v1/resources
 */

router.get("/", getAllResources);

/**
 * Download Resource
 * GET /api/v1/resources/:id/download
 */

router.get("/:id/download", downloadResource);

/**
 * Get Resource By ID
 * GET /api/v1/resources/:id
 */

router.get("/:id", getResourceById);

/**
 * ==========================================================
 * Protected Routes
 * ==========================================================
 */

router.use(authenticate);

/**
 * ==========================================================
 * Create Resource
 * POST /api/v1/resources
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.post(
  "/",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  uploadEResource,
  validate(createEResourceSchema),
  createResource
);

router.post(
  "/upload",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  uploadEResource,
  validate(createEResourceSchema),
  createResource
);

/**
 * ==========================================================
 * Update Resource
 * PATCH /api/v1/resources/:id
 *
 * Access:
 * ADMIN
 * LIBRARIAN
 * ==========================================================
 */

router.patch(
  "/:id",
  authorize(
    ROLES.ADMIN,
    ROLES.LIBRARIAN
  ),
  uploadEResource,
  validate(updateEResourceSchema),
  updateResource
);

/**
 * ==========================================================
 * Delete Resource
 * DELETE /api/v1/resources/:id
 *
 * Access:
 * ADMIN
 * ==========================================================
 */

router.delete(
  "/:id",
  authorize(ROLES.ADMIN),
  deleteResource
);

/**
 * ==========================================================
 * Export Router
 * ==========================================================
 */

export default router;

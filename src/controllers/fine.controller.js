import fineService from "../services/fine.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/**
 * ==========================================================
 * Create Fine
 * ==========================================================
 * POST /api/v1/fines
 */

export const createFine = asyncHandler(async (req, res) => {
  const fine = await fineService.createFine(req.body.issueId);

  res.status(201).json(
    new ApiResponse(
      201,
      "Fine created successfully.",
      fine
    )
  );
});

/**
 * ==========================================================
 * Get All Fines
 * ==========================================================
 * GET /api/v1/fines
 */

export const getAllFines = asyncHandler(async (req, res) => {
  const fines = await fineService.getAllFines();

  res.status(200).json(
    new ApiResponse(
      200,
      "Fines fetched successfully.",
      fines
    )
  );
});

/**
 * ==========================================================
 * Get Fine By Fine ID
 * ==========================================================
 * GET /api/v1/fines/:id
 */

export const getFineById = asyncHandler(async (req, res) => {
  const fine = await fineService.getFineById(req.params.id);

  res.status(200).json(
    new ApiResponse(
      200,
      "Fine fetched successfully.",
      fine
    )
  );
});

/**
 * ==========================================================
 * Get Member Fines
 * ==========================================================
 * GET /api/v1/fines/member/:memberId
 */

export const getMemberFines = asyncHandler(async (req, res) => {
  const fines = await fineService.getMemberFines(
    req.params.memberId
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Member fines fetched successfully.",
      fines
    )
  );
});

/**
 * ==========================================================
 * Get Unpaid Fines
 * ==========================================================
 * GET /api/v1/fines/unpaid
 */

export const getUnpaidFines = asyncHandler(async (req, res) => {
  const fines = await fineService.getUnpaidFines();

  res.status(200).json(
    new ApiResponse(
      200,
      "Unpaid fines fetched successfully.",
      fines
    )
  );
});

/**
 * ==========================================================
 * Get Paid Fines
 * ==========================================================
 * GET /api/v1/fines/paid
 */

export const getPaidFines = asyncHandler(async (req, res) => {
  const fines = await fineService.getPaidFines();

  res.status(200).json(
    new ApiResponse(
      200,
      "Paid fines fetched successfully.",
      fines
    )
  );
});

/**
 * ==========================================================
 * Pay Fine
 * ==========================================================
 * PATCH /api/v1/fines/:id/pay
 */

export const payFine = asyncHandler(async (req, res) => {
  const { paymentMethod, transactionId } = req.body;

  const fine = await fineService.payFine(
    req.params.id,
    paymentMethod,
    transactionId
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Fine paid successfully.",
      fine
    )
  );
});

/**
 * ==========================================================
 * Delete Fine
 * ==========================================================
 * DELETE /api/v1/fines/:id
 */

export const deleteFine = asyncHandler(async (req, res) => {
  await fineService.deleteFine(req.params.id);

  res.status(200).json(
    new ApiResponse(
      200,
      "Fine deleted successfully."
    )
  );
});
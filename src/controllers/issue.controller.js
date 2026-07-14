import issueService from "../services/issue.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/**
 * ==========================================================
 * Issue Book
 * ==========================================================
 * POST /api/v1/issues
 */

export const issueBook = asyncHandler(async (req, res) => {
  const issue = await issueService.issueBook({
    memberId: req.body.memberId,
    bookId: req.body.bookId,
    issuedBy: req.user._id,
  });

  res.status(201).json(
    new ApiResponse(
      201,
      "Book issued successfully.",
      issue
    )
  );
});

/**
 * ==========================================================
 * Return Book
 * ==========================================================
 * PATCH /api/v1/issues/:id/return
 */

export const returnBook = asyncHandler(async (req, res) => {
  const issue = await issueService.returnBook(
    req.params.id,
    req.body.condition,
    req.body.remarks
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Book returned successfully.",
      issue
    )
  );
});

/**
 * ==========================================================
 * Get All Issues
 * ==========================================================
 * GET /api/v1/issues
 */

export const getAllIssues = asyncHandler(async (req, res) => {
  const issues = await issueService.getAllIssues();

  res.status(200).json(
    new ApiResponse(
      200,
      "Issues fetched successfully.",
      issues
    )
  );
});

/**
 * ==========================================================
 * Get Issue By ID
 * ==========================================================
 * GET /api/v1/issues/:id
 */

export const getIssueById = asyncHandler(async (req, res) => {
  const issue = await issueService.getIssueById(
    req.params.id
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Issue fetched successfully.",
      issue
    )
  );
});

/**
 * ==========================================================
 * Get Member Issue History
 * ==========================================================
 * GET /api/v1/issues/member/:memberId
 */

export const getMemberIssueHistory = asyncHandler(
  async (req, res) => {
    const issues =
      await issueService.getMemberIssueHistory(
        req.params.memberId
      );

    res.status(200).json(
      new ApiResponse(
        200,
        "Member issue history fetched successfully.",
        issues
      )
    );
  }
);

/**
 * ==========================================================
 * Get Overdue Issues
 * ==========================================================
 * GET /api/v1/issues/overdue
 */

export const getOverdueIssues = asyncHandler(async (req, res) => {
  const issues = await issueService.getOverdueIssues();

  res.status(200).json(
    new ApiResponse(
      200,
      "Overdue issues fetched successfully.",
      issues
    )
  );
});

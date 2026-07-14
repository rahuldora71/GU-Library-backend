import reportService from "../services/report.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

export const getTopBooks = asyncHandler(async (req, res) => {
  const books = await reportService.getTopBooks(
    req.query.limit
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "Top borrowed books report fetched successfully.",
      books
    )
  );
});

export const getDashboardSummary = asyncHandler(
  async (req, res) => {
    const summary =
      await reportService.getDashboardSummary();

    res.status(200).json(
      new ApiResponse(
        200,
        "Dashboard summary fetched successfully.",
        summary
      )
    );
  }
);

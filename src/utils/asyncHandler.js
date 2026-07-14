/**
 * ==========================================================
 * Async Handler Utility
 * ==========================================================
 * Wraps asynchronous route handlers and forwards any errors
 * to the global error handling middleware.
 *
 * Usage:
 * router.get("/", asyncHandler(async (req, res) => {
 *    const users = await User.find();
 *    res.status(200).json(users);
 * }));
 * ==========================================================
 */

const asyncHandler = (requestHandler) => {
  return async (req, res, next) => {
    try {
      await requestHandler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};

export default asyncHandler;
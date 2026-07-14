import express from "express";

import {
  getDashboardSummary,
  getTopBooks,
} from "../controllers/report.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import { ROLES } from "../constants/roles.js";

const router = express.Router();

router.use(authenticate);
router.use(authorize(ROLES.ADMIN, ROLES.LIBRARIAN));

router.get("/top-books", getTopBooks);
router.get("/summary", getDashboardSummary);

export default router;

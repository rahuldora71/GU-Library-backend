import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import bookRoutes from "./routes/book.routes.js";
import issueRoutes from "./routes/issue.routes.js";
import reservationRoutes from "./routes/reservation.routes.js";
import fineRoutes from "./routes/fine.routes.js";
import eResourceRoutes from "./routes/eResource.routes.js";
import reportRoutes from "./routes/report.routes.js";

import errorMiddleware from "./middleware/error.middleware.js";

import {
  apiRateLimiter,
} from "./middleware/rateLimiter.middleware.js";

/**
 * ==========================================================
 * Express App
 * ==========================================================
 */

const app = express();

/**
 * ==========================================================
 * Security Middleware
 * ==========================================================
 */

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

/**
 * ==========================================================
 * CORS Configuration
 * ==========================================================
 */

// app.use(
//   cors({
//     origin: process.env.CLIENT_URL,
//     credentials: true,
//   })
// );
/**
 * ==========================================================
 * CORS Configuration
 * ==========================================================
 */

const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((origin) => origin.trim())
  : [];

  console.log("CLIENT_URL:", process.env.CLIENT_URL);
console.log("Allowed Origins:", allowedOrigins);
app.use(
  cors({
    origin: (origin, callback) => {
       console.log("CLIENT_URL:", process.env.CLIENT_URL);
console.log("Allowed Origins:", allowedOrigins);
      // Allow requests without an Origin header
      // (Postman, server-to-server, mobile apps)
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(
        new Error(`CORS Error: ${origin} is not allowed.`)
      );
    },
    credentials: true,
    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

/**
 * ==========================================================
 * Rate Limiter
 * ==========================================================
 */

app.use(apiRateLimiter);

/**
 * ==========================================================
 * Compression
 * ==========================================================
 */

app.use(compression());

/**
 * ==========================================================
 * Body Parsers
 * ==========================================================
 */

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(cookieParser());

/**
 * ==========================================================
 * Logger
 * ==========================================================
 */

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

/**
 * ==========================================================
 * Health Check
 * ==========================================================
 */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "GU Library Management System API",
    version: "1.0.0",
  });
});

/**
 * ==========================================================
 * API Routes
 * ==========================================================
 */

app.use("/api/v1/auth", authRoutes);
app.use("/api/auth", authRoutes);

app.use("/api/v1/users", userRoutes);
app.use("/api/users", userRoutes);

app.use("/api/v1/books", bookRoutes);
app.use("/api/books", bookRoutes);

app.use("/api/v1/issues", issueRoutes);
app.use("/api/issues", issueRoutes);

app.use(
  "/api/v1/reservations",
  reservationRoutes
);
app.use("/api/reservations", reservationRoutes);

app.use("/api/v1/fines", fineRoutes);
app.use("/api/fines", fineRoutes);

app.use(
  "/api/v1/resources",
  eResourceRoutes
);
app.use("/api/resources", eResourceRoutes);
app.use("/api/v1/eresources", eResourceRoutes);
app.use("/api/eresources", eResourceRoutes);

app.use("/api/v1/reports", reportRoutes);
app.use("/api/reports", reportRoutes);

/**
 * ==========================================================
 * 404 Route
 * ==========================================================
 */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

/**
 * ==========================================================
 * Global Error Handler
 * ==========================================================
 */

app.use(errorMiddleware);

/**
 * ==========================================================
 * Export App
 * ==========================================================
 */

export default app;

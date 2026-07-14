import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("\n=========================================");
      console.log("GU Library Management System");
      console.log("=========================================");
      console.log(`Server Running : http://localhost:${PORT}`);
      console.log(`Environment    : ${process.env.NODE_ENV}`);
      console.log("Database       : Connected");
      console.log("=========================================\n");
    });
  } catch (error) {
    console.error("Server Startup Failed");
    console.error(error.message);
    process.exit(1);
  }
};

process.on("unhandledRejection", (error) => {
  console.error("Unhandled Rejection");
  console.error(error);
  process.exit(1);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception");
  console.error(error);
  process.exit(1);
});

process.on("SIGINT", () => {
  console.log("\nServer stopped by user.");
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("\nServer terminated.");
  process.exit(0);
});

startServer();

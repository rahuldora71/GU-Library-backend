import mongoose from "mongoose";
import dns from "node:dns";

dns.setServers(["1.1.1.1"]);
/**
 * Connect to MongoDB Database
 */
const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "library_management",
      autoIndex: process.env.NODE_ENV !== "production",
      maxPoolSize: 10,
      minPoolSize: 2,
      
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log("========================================");
    console.log("✅ MongoDB Connected Successfully");
    console.log(`📦 Database : ${connection.connection.name}`);
    console.log(`🌍 Host     : ${connection.connection.host}`);
    console.log("========================================");
  } catch (error) {
    console.error("========================================");
    console.error("❌ MongoDB Connection Failed");
    console.error(error.message);
    console.error("========================================");

    process.exit(1);
  }
};

/**
 * MongoDB Connection Events
 */
mongoose.connection.on("connected", () => {
  console.log("🟢 MongoDB Connection Established");
});

mongoose.connection.on("error", (error) => {
  console.error("🔴 MongoDB Error :", error.message);
});

mongoose.connection.on("disconnected", () => {
  console.log("🟡 MongoDB Disconnected");
});

/**
 * Graceful Shutdown
 */
const gracefulShutdown = async () => {
  try {
    await mongoose.connection.close();

    console.log("🔒 MongoDB Connection Closed");

    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

process.on("SIGINT", gracefulShutdown);
process.on("SIGTERM", gracefulShutdown);

export default connectDB;
const mongoose = require("mongoose");

const connectDB = async () => {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    console.error("MongoDB connection failed: MONGODB_URI is not configured.");
    throw new Error("MONGODB_URI is not configured.");
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected successfully.");
  } catch {
    console.error(
      "MongoDB connection failed. Check MONGODB_URI and Atlas network access.",
    );
    throw new Error("MongoDB connection failed.");
  }
};

module.exports = connectDB;

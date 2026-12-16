require("dotenv").config();

const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/applications", applicationRoutes);

app.get("/api/health", (req, res) => {
  const isDatabaseConnected = mongoose.connection.readyState === 1;
  const database = isDatabaseConnected ? "connected" : "disconnected";

  res.json({
    success: isDatabaseConnected,
    database,
    message: `JobTrack API is running and MongoDB is ${database}.`,
  });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch {
    console.error("Server startup aborted because MongoDB connection failed.");
    process.exit(1);
  }
};

startServer();

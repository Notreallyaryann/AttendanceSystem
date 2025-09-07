import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./utils/db.js"; 
import studentRoutes from "./routes/student.routes.js";
import classRoutes from "./routes/class.routes.js";
import userRoutes from "./routes/user.routes.js";

import attendanceHistoryRoutes from "./routes/attendanceHistory.routes.js";








dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Student routes
app.use("/api/students", studentRoutes);
//class route
app.use("/api/class", classRoutes);

//user route
app.use("/api/user", userRoutes);

//attendance history route

app.use("/api/attendance", attendanceHistoryRoutes);

const startServer = async () => {
  try {
    await db(); // connect to MongoDB
    app.listen(PORT, () => {
      console.log(`App is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to DB", error);
    process.exit(1); 
  }
};

startServer();




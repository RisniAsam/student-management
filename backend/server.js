
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware - Request data-va process panna use pannum
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Test route - Backend server work aagudha-nu check pannum
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student Management API"
  });
});

// Student API routes-ah connect pannum
app.use("/api/students", studentRoutes);

// Database connect aanathukku piragu server start pannum
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

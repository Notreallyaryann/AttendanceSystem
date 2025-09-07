import express from "express";
import { createStudent, markAttendance } from "../controller/student.controller.js";

const router = express.Router();

// Register student and generate QR code
router.post("/create", createStudent);

// Mark attendance
router.post("/attendance", markAttendance);

export default router;

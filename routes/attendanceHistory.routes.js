

import express from 'express';
import { getStudentAttendance } from '../controller/attendanceHistory.controller.js';

const router = express.Router();

// Get attendance for a specific student
router.get("/student/:studentId", getStudentAttendance);

export default router;

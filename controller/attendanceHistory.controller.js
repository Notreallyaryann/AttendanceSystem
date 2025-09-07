import Attendance from '../models/attendance.model.js';
import Student from '../models/student.model.js';

export const getStudentAttendance = async (req, res) => {
  try {
    const { studentId } = req.params;

    if (!studentId) {
      return res.status(400).json({
        message: "Student ID is required",
        success: false,
      });
    }

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
        success: false,
      });
    }

    const attendanceRecords = await Attendance.find({ student: studentId })
      .populate("class", "name grade section") 
      .sort({ date: -1 });

    return res.status(200).json({
      message: "Attendance fetched successfully",
      success: true,
      attendance: attendanceRecords,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

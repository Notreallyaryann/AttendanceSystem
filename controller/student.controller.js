import Student from "../models/Student.js";
import Attendance from "../models/attendance.model.js";

export const markAttendance = async (req, res) => {
  try {
    const { qrCodeIdentifier, status } = req.body;

    if (!qrCodeIdentifier) {
      return res.status(400).json({
        message: "QR Code Identifier is required",
        success: false
      });
    }

    // Find studen
    const student = await Student.findOne({ qrCodeIdentifier, isActive: true }).populate("class");
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
        success: false
      });
    }

    // Check if attendance is already marked today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingAttendance = await Attendance.findOne({
      student: student._id,
      date: { $gte: today }
    });

    if (existingAttendance) {
      return res.status(400).json({
        message: "Attendance already marked",
        success: false
      });
    }

    // Create attendance
    const attendance = await Attendance.create({
      student: student._id,
      class: student.class._id,
      date: new Date(),
      status: status || "Present",
      markedAt: new Date()
    });

    // Update lastAttendanceDate
    student.lastAttendanceDate = new Date();
    await student.save();

    return res.status(201).json({
      message: "Attendance marked",
      attendance,
      success: true
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
      success: false
    });
  }
};

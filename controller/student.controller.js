
import Student from "../models/Student.model.js";
import Attendance from "../models/attendance.model.js";
import { v4 as uuidv4 } from "uuid";
import QRCode from "qrcode";

// Create student and generate QR code
export const createStudent = async (req, res) => {
  try {
    const { admissionId, name, parentName, gender, dateOfBirth, classId } = req.body;

    if (!admissionId || !name || !parentName || !gender || !dateOfBirth || !classId) {
      return res.status(400).json({
        message: "All Fields are required",
        success: false
      });
    }

    const qrCodeIdentifier = uuidv4(); // unique QR identifier

    // Create student
    const student = await Student.create({
      admissionId,
      name,
      parentName,
      gender,
      dateOfBirth,
      qrCodeIdentifier,
      class: classId,
    });

    // Generate QR code image 
    const qrCodeImage = await QRCode.toDataURL(qrCodeIdentifier);

    return res.status(201).json({
      message: "Student created successfully",
      success: true,
      student,
      qrCodeImage,
    });
  } catch (error) {
    console.error("Create Student Error:", error);
    res.status(500).json({ 
      message: "Internal server error",
       success: false });
  }
};

// Mark attendance for student
export const markAttendance = async (req, res) => {
  try {
    const { qrCodeIdentifier, status } = req.body;

    if (!qrCodeIdentifier) {
      return res.status(400).json({
         message: "QR Code Identifier required",
          success: false });
    }

    // Find student and populate class
    const student = await Student.findOne({ qrCodeIdentifier, isActive: true }).populate("class");
    if (!student) {
      return res.status(404).json({ 
        message: "Student not found", 
        success: false });
    }

    // Check if attendance is already marked today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingAttendance = await Attendance.findOne({
      student: student._id,
      date: { $gte: today },
    });

    if (existingAttendance) {
      return res.status(400).json({ 
        message: "Attendance already marked", 
        success: false });
    }

    // Create attendance
    const attendance = await Attendance.create({
      student: student._id,
      class: student.class._id,   // class populated from student
      date: new Date(),
      status: status || "Present",
      markedAt: new Date(),
    });

    // Update last attendance date
    student.lastAttendanceDate = new Date();
    await student.save();

    return res.status(201).json({
      message: "Attendance marked",
      success: true,
      attendance,
    });
  } catch (error) {
    console.error("Mark Attendance Error:", error);
    res.status(500).json({ 
      message: "Internal server error", 
      success: false });
  }
};



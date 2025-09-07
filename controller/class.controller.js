import Class from "../models/class.model.js";

export const createClass = async (req, res) => {
  try {
    const { name, grade, section } = req.body; 

    if (!name || !grade) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    const newClass = await Class.create({
      name,
      grade,
      section: section || "A" // agar section nahi bheja to default 'A' lag jaayega
    });

    return res.status(201).json({
      message: "Class created successfully",
      success: true,
      class: newClass,
    });
  } catch (error) {

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};



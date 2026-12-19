const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const authMiddleware = require("../middleware/authMiddleware");

// ============================
// GET ALL STUDENTS
// ============================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const students = await Student.find().populate("owner", "name email");

    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ============================
// ADD STUDENT
// ============================
router.post("/", authMiddleware, async (req, res) => {
  try {
    const student = new Student({
      name: req.body.name,
      education: req.body.education,
      email: req.body.email,
      skills: req.body.skills,

      owner: req.user.id,
    });

    const savedStudent = await student.save();

    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// ============================
// UPDATE STUDENT
// ============================
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    if (student.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only edit your own students.",
      });
    }

    student.name = req.body.name;
    student.education = req.body.education;
    student.email = req.body.email;
    student.skills = req.body.skills;

    const updatedStudent = await student.save();

    res.json(updatedStudent);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// ============================
// DELETE STUDENT
// ============================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    if (student.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own students.",
      });
    }

    await Student.findByIdAndDelete(req.params.id);

    res.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
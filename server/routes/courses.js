const express = require("express");
const router = express.Router();
const Course = require("../models/course");
const protect = require("../middleware/auth");

// Get all courses
router.get("/", async (req, res) => {
  const courses = await Course.find().populate("instructor", "name email");
  res.json(courses);
});

// Create course (only instructor)
router.post("/", protect, async (req, res) => {
  if (req.user.role !== "instructor") {
    return res.status(403).json({ message: "Only instructors can create courses" });
  }

  const { title, description } = req.body;
  const course = await Course.create({ title, description, instructor: req.user.id });
  res.status(201).json(course);
});

// Enroll in course (only student)
router.post("/:id/enroll", protect, async (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ message: "Only students can enroll" });
  }

  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  if (!course.students.includes(req.user.id)) {
    course.students.push(req.user.id);
    await course.save();
  }

  res.json(course);
});

module.exports = router;

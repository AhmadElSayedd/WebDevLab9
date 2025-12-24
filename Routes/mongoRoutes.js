const express = require("express");
const router = express.Router();
const Course = require("../Model/mongo");

// Create new course
router.post("/", async (req, res) => {
    try {
        const course = await Course.create(req.body);
        res.status(201).json({
            success: true,
            data: course
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to create course",
            error: error.message
        });
    }
});                                                 
// Retrieve all courses
router.get("/", async (req, res) => {
    try {
        const allCourses = await Course.find({}).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: allCourses.length,
            data: allCourses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve courses",
            error: error.message
        });
    }
});
// Get single course by ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id);
        
        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found with the provided ID"
            });
        }
        
        res.status(200).json({
            success: true,
            data: course
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid course ID format",
            error: error.message
        });
    }
});

module.exports = router;
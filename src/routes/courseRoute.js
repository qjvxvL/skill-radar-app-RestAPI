const express = require('express');
const router = express.Router();
const CourseController = require('../controllers/courseController');

// CREATE - POST New Course
router.post('/', CourseController.createNewCourse);

// READ - GET All Courses (with optional query filter)
router.get('/', CourseController.getAllCourses);

// READ - GET Course by ID
router.get('/:id', CourseController.getCourseById);

// UPDATE - PATCH Course
router.patch('/:id', CourseController.updateCourse);

// DELETE - DELETE Course
router.delete('/:id', CourseController.deleteCourse);

module.exports = router;
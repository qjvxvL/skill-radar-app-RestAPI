const express = require('express');
const router = express.Router();
const CourseLevelController = require('../controllers/courseLevelController');

// READ - GET All Course Levels
router.get('/', CourseLevelController.getAllCourseLevels);

// READ - GET Course Level by ID
router.get('/:id', CourseLevelController.getCourseLevelById);

// UPDATE - PATCH Course Level (rename only)
router.patch('/:id', CourseLevelController.updateCourseLevel);

module.exports = router;
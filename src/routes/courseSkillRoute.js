const express = require('express');
const router = express.Router();
const CourseSkillController = require('../controllers/courseSkillController');

// CREATE - Assign skill to course
router.post('/', CourseSkillController.assignSkillToCourse);

// READ - Get all course-skill relations
router.get('/', CourseSkillController.getAllCourseSkills);

// READ - Get skills by course ID
router.get('/course/:courseId', CourseSkillController.getSkillsByCourseId);

// READ - Get courses by skill ID
router.get('/skill/:skillId', CourseSkillController.getCoursesBySkillId);

// DELETE - Remove skill from course
router.delete('/:courseId/:skillId', CourseSkillController.removeSkillFromCourse);

module.exports = router;
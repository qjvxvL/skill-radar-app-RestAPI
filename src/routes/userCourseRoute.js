const express = require('express');
const router = express.Router();
const UserCourseController = require('../controllers/userCourseController');

// ===== COLLECTION OPERATIONS =====
router.post('/', UserCourseController.enrollUserToCourse);
router.get('/', UserCourseController.getAllUserCourses);

// ===== RESOURCE QUERIES =====
router.get('/user/:userId', UserCourseController.getCoursesByUserId);
router.get('/course/:courseId', UserCourseController.getUsersByCourseId);

// ===== RESOURCE ACTIONS =====
router.patch('/:userId/:courseId/complete', UserCourseController.markCourseComplete);
router.patch('/:userId/:courseId/incomplete', UserCourseController.markCourseIncomplete);
router.delete('/:userId/:courseId', UserCourseController.unenrollUserFromCourse);

module.exports = router;
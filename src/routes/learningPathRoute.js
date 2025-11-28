const express = require('express');
const router = express.Router();
const LearningPathController = require('../controllers/learningPathController');

// CREATE - POST New Learning Path
router.post('/', LearningPathController.createNewLearningPath);

// READ - GET All Learning Paths
router.get('/', LearningPathController.getAllLearningPaths);

// READ - GET Learning Path by ID
router.get('/:id', LearningPathController.getLearningPathById);

// UPDATE - PATCH Learning Path
router.patch('/:id', LearningPathController.updateLearningPath);

// DELETE - DELETE Learning Path
router.delete('/:id', LearningPathController.deleteLearningPath);

module.exports = router;
const express = require('express');
const router = express.Router();
const SkillRadarController = require('../controllers/skillRadarController');

// GET Skill Radar Data for User
router.get('/:userId', SkillRadarController.getSkillRadarByUserId);

// GET Overall Progress for User
router.get('/:userId/progress', SkillRadarController.getOverallProgress);

// GET Complete User Skill Profile (Radar + Progress)
router.get('/:userId/profile', SkillRadarController.getUserSkillProfile);

module.exports = router;
const express = require('express');
const router = express.Router();
const SkillController = require('../controllers/skillController');

// CREATE - POST New Skill
router.post('/', SkillController.createNewSkill);

// READ - GET All Skills
router.get('/', SkillController.getAllSkills);

// READ - GET Skill by ID
router.get('/:id', SkillController.getSkillById);

// UPDATE - PATCH Skill
router.patch('/:id', SkillController.updateSkill);

// DELETE - DELETE Skill
router.delete('/:id', SkillController.deleteSkill);

module.exports = router;
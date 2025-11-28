const SkillModel = require('../models/skillModel');
// GET All Skills
const getAllSkills = async (req, res) => {
  try {
    const skills = await SkillModel.getAllSkills();

    res.status(200).json({
      success: true,
      message: 'Skills retrieved successfully',
      data: skills,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// GET Skill by ID
const getSkillById = async (req, res) => {
  try {
    const { id } = req.params;
    const skill = await SkillModel.getSkillById(id);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Skill retrieved successfully',
      data: skill,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// CREATE New Skill
const createNewSkill = async (req, res) => {
  try {
    const newSkill = await SkillModel.createNewSkill(req.body);

    res.status(201).json({
      success: true,
      message: 'Skill created successfully',
      data: newSkill,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// UPDATE Skill
const updateSkill = async (req, res) => {
  try {
    const { id } = req.params;

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update',
      });
    }

    const updatedSkill = await SkillModel.updateSkill(id, req.body);

    if (!updatedSkill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Skill updated successfully',
      data: updatedSkill,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// DELETE Skill
const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedSkill = await SkillModel.deleteSkill(id);

    if (!deletedSkill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Skill deleted successfully',
      data: deletedSkill,
    });
  } catch (error) {
    // Handle foreign key constraint
    if (error.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'Cannot delete skill with existing related data',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

module.exports = {
  getAllSkills,
  getSkillById,
  createNewSkill,
  updateSkill,
  deleteSkill,
};
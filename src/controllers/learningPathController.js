const LearningPathModel = require('../models/learningPathModel');

// GET All Learning Paths
const getAllLearningPaths = async (req, res) => {
  try {
    const learningPaths = await LearningPathModel.getAllLearningPaths();

    res.status(200).json({
      success: true,
      message: 'Learning paths retrieved successfully',
      data: learningPaths,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// GET Learning Path by ID
const getLearningPathById = async (req, res) => {
  try {
    const { id } = req.params;
    const learningPath = await LearningPathModel.getLearningPathById(id);

    if (!learningPath) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Learning path retrieved successfully',
      data: learningPath,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// CREATE New Learning Path
const createNewLearningPath = async (req, res) => {
  try {
    const newLearningPath = await LearningPathModel.createNewLearningPath(req.body);

    res.status(201).json({
      success: true,
      message: 'Learning path created successfully',
      data: newLearningPath,
    });
  } catch (error) {
    // Handle duplicate key
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Learning path ID already exists',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// UPDATE Learning Path
const updateLearningPath = async (req, res) => {
  try {
    const { id } = req.params;

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update',
      });
    }

    const updatedLearningPath = await LearningPathModel.updateLearningPath(id, req.body);

    if (!updatedLearningPath) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Learning path updated successfully',
      data: updatedLearningPath,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// DELETE Learning Path
const deleteLearningPath = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedLearningPath = await LearningPathModel.deleteLearningPath(id);

    if (!deletedLearningPath) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Learning path deleted successfully',
      data: deletedLearningPath,
    });
  } catch (error) {
    // Handle foreign key constraint
    if (error.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'Cannot delete learning path with existing related data',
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
  getAllLearningPaths,
  getLearningPathById,
  createNewLearningPath,
  updateLearningPath,
  deleteLearningPath,
};

const CourseLevelModel = require('../models/courseLevelModel');

// GET All Course Levels
const getAllCourseLevels = async (req, res) => {
  try {
    const courseLevels = await CourseLevelModel.getAllCourseLevels();

    res.status(200).json({
      success: true,
      message: 'Course levels retrieved successfully',
      data: courseLevels,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// GET Course Level by ID
const getCourseLevelById = async (req, res) => {
  try {
    const { id } = req.params;
    const courseLevel = await CourseLevelModel.getCourseLevelById(id);

    if (!courseLevel) {
      return res.status(404).json({
        success: false,
        message: 'Course level not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course level retrieved successfully',
      data: courseLevel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// CREATE New Course Level
const createNewCourseLevel = async (req, res) => {
  try {
    const newCourseLevel = await CourseLevelModel.createNewCourseLevel(req.body);

    res.status(201).json({
      success: true,
      message: 'Course level created successfully',
      data: newCourseLevel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// UPDATE Course Level
const updateCourseLevel = async (req, res) => {
  try {
    const { id } = req.params;

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update',
      });
    }

    const updatedCourseLevel = await CourseLevelModel.updateCourseLevel(id, req.body);

    if (!updatedCourseLevel) {
      return res.status(404).json({
        success: false,
        message: 'Course level not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course level updated successfully',
      data: updatedCourseLevel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// DELETE Course Level
const deleteCourseLevel = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCourseLevel = await CourseLevelModel.deleteCourseLevel(id);

    if (!deletedCourseLevel) {
      return res.status(404).json({
        success: false,
        message: 'Course level not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course level deleted successfully',
      data: deletedCourseLevel,
    });
  } catch (error) {
    // Handle foreign key constraint
    if (error.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'Cannot delete course level with existing related courses',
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
  getAllCourseLevels,
  getCourseLevelById,
  createNewCourseLevel,
  updateCourseLevel,
  deleteCourseLevel,
};

const CourseModel = require('../models/courseModel');

// GET All Courses
const getAllCourses = async (req, res) => {
  try {
    // eslint-disable-next-line camelcase
    const { learning_path_id } = req.query;

    let courses;
    // eslint-disable-next-line camelcase
    if (learning_path_id) {
      courses = await CourseModel.getCoursesByLearningPathId(learning_path_id);
    } else {
      courses = await CourseModel.getAllCourses();
    }

    res.status(200).json({
      success: true,
      message: 'Courses retrieved successfully',
      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// GET Course by ID
const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await CourseModel.getCourseById(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course retrieved successfully',
      data: course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// CREATE New Course
const createNewCourse = async (req, res) => {
  try {
    const newCourse = await CourseModel.createNewCourse(req.body);

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: newCourse,
    });
  } catch (error) {
    // Handle foreign key constraint
    if (error.code === '23503') {
      return res.status(400).json({
        success: false,
        message: 'Invalid learning_path_id or course_level_id',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// UPDATE Course
const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update',
      });
    }

    const updatedCourse = await CourseModel.updateCourse(id, req.body);

    if (!updatedCourse) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      data: updatedCourse,
    });
  } catch (error) {
    // Handle foreign key constraint
    if (error.code === '23503') {
      return res.status(400).json({
        success: false,
        message: 'Invalid learning_path_id or course_level_id',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// DELETE Course
const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCourse = await CourseModel.deleteCourse(id);

    if (!deletedCourse) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
      data: deletedCourse,
    });
  } catch (error) {
    // Handle foreign key constraint
    if (error.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'Cannot delete course with existing related data',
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
  getAllCourses,
  getCourseById,
  createNewCourse,
  updateCourse,
  deleteCourse,
};

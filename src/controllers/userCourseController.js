/* eslint-disable camelcase */
const UserCourseModel = require('../models/userCourseModel');

// GET All User-Course Enrollments
const getAllUserCourses = async (req, res) => {
  try {
    const userCourses = await UserCourseModel.getAllUserCourses();

    res.status(200).json({
      success: true,
      message: 'User courses retrieved successfully',
      data: userCourses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// GET Courses by User ID with Query Parameters
const getCoursesByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const { status, stats } = req.query;

    // If stats=true, return statistics
    if (stats === 'true') {
      const data = await UserCourseModel.getUserCourseStats(userId);
      return res.status(200).json({
        success: true,
        message: 'User course statistics retrieved successfully',
        data,
      });
    }

    // If status=completed, return completed courses
    if (status === 'completed') {
      const data = await UserCourseModel.getCompletedCoursesByUserId(userId);
      return res.status(200).json({
        success: true,
        message: 'Completed courses retrieved successfully',
        data,
      });
    }

    // If status=in-progress, return in-progress courses
    if (status === 'in-progress') {
      const data = await UserCourseModel.getInProgressCoursesByUserId(userId);
      return res.status(200).json({
        success: true,
        message: 'In-progress courses retrieved successfully',
        data,
      });
    }

    // Default: return all courses
    const courses = await UserCourseModel.getCoursesByUserId(userId);

    if (courses.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No courses found for this user',
      });
    }

    res.status(200).json({
      success: true,
      message: 'User courses retrieved successfully',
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

// GET Users by Course ID
const getUsersByCourseId = async (req, res) => {
  try {
    const { courseId } = req.params;

    const users = await UserCourseModel.getUsersByCourseId(courseId);

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No users found for this course',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course users retrieved successfully',
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// CREATE User-Course Enrollment (Enroll user to course)
const enrollUserToCourse = async (req, res) => {
  try {
    const { user_id, course_id } = req.body;

    // Validasi input
    if (!user_id || !course_id) {
      return res.status(400).json({
        success: false,
        message: 'user_id and course_id are required',
      });
    }

    const enrollment = await UserCourseModel.enrollUserToCourse(req.body);

    res.status(201).json({
      success: true,
      message: 'User enrolled to course successfully',
      data: enrollment,
    });
  } catch (error) {
    // Handle duplicate enrollment (23505)
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'User is already enrolled in this course',
      });
    }

    // Handle foreign key violation (23503) - user or course not found
    if (error.code === '23503') {
      return res.status(404).json({
        success: false,
        message: 'User or course not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// PATCH - Mark Course as Complete
const markCourseComplete = async (req, res) => {
  try {
    const { userId, courseId } = req.params;

    // Check if enrollment exists
    const courses = await UserCourseModel.getCoursesByUserId(userId);
    const enrollment = courses.find((c) => c.course_id == courseId);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'User is not enrolled in this course',
      });
    }

    // Check if already completed
    if (enrollment.completed) {
      return res.status(400).json({
        success: false,
        message: 'Course is already completed',
        data: enrollment,
      });
    }

    const updatedCourse = await UserCourseModel.markCourseComplete(userId, courseId);

    res.status(200).json({
      success: true,
      message: '🎉 Congratulations! Course completed successfully!',
      data: updatedCourse,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// PATCH - Mark Course as Incomplete
const markCourseIncomplete = async (req, res) => {
  try {
    const { userId, courseId } = req.params;

    const updatedCourse = await UserCourseModel.markCourseIncomplete(userId, courseId);

    if (!updatedCourse) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course marked as incomplete',
      data: updatedCourse,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// DELETE User-Course Enrollment (Unenroll user from course)
const unenrollUserFromCourse = async (req, res) => {
  try {
    const { userId, courseId } = req.params;

    const unenrollment = await UserCourseModel.unenrollUserFromCourse(userId, courseId);

    if (!unenrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'User unenrolled from course successfully',
      data: unenrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

module.exports = {
  getAllUserCourses,
  getCoursesByUserId,
  getUsersByCourseId,
  enrollUserToCourse,
  markCourseComplete,
  markCourseIncomplete,
  unenrollUserFromCourse,
};
/* eslint-disable camelcase */
const CourseSkillModel = require('../models/courseSkillModel');

// GET All Course-Skill Relations
const getAllCourseSkills = async (req, res) => {
  try {
    const courseSkills = await CourseSkillModel.getAllCourseSkills();

    res.status(200).json({
      success: true,
      message: 'Course-skill relations retrieved successfully',
      data: courseSkills,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// GET Skills by Course ID
const getSkillsByCourseId = async (req, res) => {
  try {
    const { courseId } = req.params;

    const skills = await CourseSkillModel.getSkillsByCourseId(courseId);

    if (skills.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No skills found for this course',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Course skills retrieved successfully',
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

// GET Courses by Skill ID
const getCoursesBySkillId = async (req, res) => {
  try {
    const { skillId } = req.params;

    const courses = await CourseSkillModel.getCoursesBySkillId(skillId);

    if (courses.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No courses found for this skill',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Skill courses retrieved successfully',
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

// CREATE Course-Skill Relation (Assign skill to course)
const assignSkillToCourse = async (req, res) => {
  try {
    const { course_id, skill_id } = req.body;

    // Validasi input
    if (!course_id || !skill_id) {
      return res.status(400).json({
        success: false,
        message: 'course_id and skill_id are required',
      });
    }

    const assignment = await CourseSkillModel.assignSkillToCourse(req.body);

    res.status(201).json({
      success: true,
      message: 'Skill assigned to course successfully',
      data: assignment,
    });
  } catch (error) {
    // Handle duplicate assignment (23505)
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'This skill is already assigned to the course',
      });
    }

    // Handle foreign key violation (23503) - course or skill not found
    if (error.code === '23503') {
      return res.status(404).json({
        success: false,
        message: 'Course or skill not found',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// DELETE Course-Skill Relation (Remove skill from course)
const removeSkillFromCourse = async (req, res) => {
  try {
    const { courseId, skillId } = req.params;

    const removal = await CourseSkillModel.removeSkillFromCourse(courseId, skillId);

    if (!removal) {
      return res.status(404).json({
        success: false,
        message: 'Course-skill relation not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Skill removed from course successfully',
      data: removal,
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
  getAllCourseSkills,
  getSkillsByCourseId,
  getCoursesBySkillId,
  assignSkillToCourse,
  removeSkillFromCourse,
};
/* eslint-disable camelcase */
const SkillRadarModel = require('../models/skillRadarModel');

// GET Skill Radar Data for User
const getSkillRadarByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const skillRadarData = await SkillRadarModel.getSkillRadarByUserId(userId);

    if (skillRadarData.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No skill data found for this user',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Skill radar data retrieved successfully',
      data: skillRadarData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// GET Overall Progress for User
const getOverallProgress = async (req, res) => {
  try {
    const { userId } = req.params;

    const overallProgress = await SkillRadarModel.getOverallProgress(userId);

    res.status(200).json({
      success: true,
      message: 'Overall progress retrieved successfully',
      data: {
        user_id: userId,
        overall_progress: overallProgress,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

// GET Complete User Skill Profile (Radar + Progress)
const getUserSkillProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const skillRadarData = await SkillRadarModel.getSkillRadarByUserId(userId);
    const overallProgress = await SkillRadarModel.getOverallProgress(userId);

    if (skillRadarData.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No skill data found for this user',
      });
    }

    res.status(200).json({
      success: true,
      message: 'User skill profile retrieved successfully',
      data: {
        user_id: userId,
        overall_progress: overallProgress,
        skills: skillRadarData,
      },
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
  getSkillRadarByUserId,
  getOverallProgress,
  getUserSkillProfile,
};
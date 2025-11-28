const dbPool = require('../config/database');

// GET Skill Radar Data for User
const getSkillRadarByUserId = async (userId) => {
  const POSTGRESQL_QUERY = `
    WITH user_skills AS (
      -- Get all unique skills from courses the user is enrolled in
      SELECT DISTINCT
        s.skill_id,
        s.skill_name
      FROM user_course uc
      JOIN course_skill cs ON uc.course_id = cs.course_id
      JOIN skill s ON cs.skill_id = s.skill_id
      WHERE uc.user_id = $1
    ),
    skill_course_count AS (
      -- Count total courses per skill that teach it
      SELECT
        cs.skill_id,
        COUNT(DISTINCT cs.course_id) as total_courses
      FROM course_skill cs
      GROUP BY cs.skill_id
    ),
    user_skill_course_count AS (
      -- Count courses the user has enrolled per skill
      SELECT
        cs.skill_id,
        COUNT(DISTINCT uc.course_id) as enrolled_courses
      FROM user_course uc
      JOIN course_skill cs ON uc.course_id = cs.course_id
      WHERE uc.user_id = $1
      GROUP BY cs.skill_id
    )
    SELECT
      us.skill_id,
      us.skill_name,
      COALESCE(usc.enrolled_courses, 0) as courses_completed,
      COALESCE(scc.total_courses, 0) as total_courses,
      CASE
        WHEN COALESCE(scc.total_courses, 0) = 0 THEN 0
        ELSE ROUND((COALESCE(usc.enrolled_courses, 0)::numeric / scc.total_courses::numeric) * 100, 2)
      END as skill_level
    FROM user_skills us
    LEFT JOIN skill_course_count scc ON us.skill_id = scc.skill_id
    LEFT JOIN user_skill_course_count usc ON us.skill_id = usc.skill_id
    ORDER BY us.skill_name;
  `;

  const result = await dbPool.query(POSTGRESQL_QUERY, [userId]);
  return result.rows;
};

// GET Overall Progress for User
const getOverallProgress = async (userId) => {
  const skills = await getSkillRadarByUserId(userId);

  if (skills.length === 0) {
    return 0;
  }

  const totalLevel = skills.reduce((sum, skill) => sum + parseFloat(skill.skill_level), 0);
  const overallProgress = (totalLevel / skills.length).toFixed(2);

  return parseFloat(overallProgress);
};

module.exports = {
  getSkillRadarByUserId,
  getOverallProgress,
};
const dbPool = require('../config/database');

// GET All Course-Skill Relations
const getAllCourseSkills = async () => {
  const POSTGRESQL_QUERY = `
    SELECT
      cs.course_id,
      cs.skill_id,
      c.course_name,
      s.skill_name
    FROM course_skill cs
    LEFT JOIN course c ON cs.course_id = c.course_id
    LEFT JOIN skill s ON cs.skill_id = s.skill_id
    ORDER BY cs.course_id, cs.skill_id
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY);
  return result.rows;
};

// GET Skills by Course ID
const getSkillsByCourseId = async (courseId) => {
  const POSTGRESQL_QUERY = `
    SELECT
      s.skill_id,
      s.skill_name
    FROM course_skill cs
    JOIN skill s ON cs.skill_id = s.skill_id
    WHERE cs.course_id = $1
    ORDER BY s.skill_id
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY, [courseId]);
  return result.rows;
};

// GET Courses by Skill ID
const getCoursesBySkillId = async (skillId) => {
  const POSTGRESQL_QUERY = `
    SELECT
      c.course_id,
      c.course_name,
      c.hours_to_study,
      lp.learning_path_name,
      cl.course_level
    FROM course_skill cs
    JOIN course c ON cs.course_id = c.course_id
    LEFT JOIN learning_path lp ON c.learning_path_id = lp.learning_path_id
    LEFT JOIN course_level cl ON c.course_level_id = cl.course_level_id
    WHERE cs.skill_id = $1
    ORDER BY c.course_id
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY, [skillId]);
  return result.rows;
};

// CREATE Course-Skill Relation (Assign skill to course)
const assignSkillToCourse = async (body) => {
  const POSTGRESQL_QUERY = `
    INSERT INTO course_skill (course_id, skill_id)
    VALUES ($1, $2)
    RETURNING *
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY, [
    body.course_id,
    body.skill_id
  ]);
  return result.rows[0];
};

// DELETE Course-Skill Relation
const removeSkillFromCourse = async (courseId, skillId) => {
  const POSTGRESQL_QUERY = `
    DELETE FROM course_skill
    WHERE course_id = $1 AND skill_id = $2
    RETURNING *
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY, [courseId, skillId]);
  return result.rows[0] || null;
};

module.exports = {
  getAllCourseSkills,
  getSkillsByCourseId,
  getCoursesBySkillId,
  assignSkillToCourse,
  removeSkillFromCourse,
};
// ============================================
// FIXED: courseLevelModel.js
// ============================================
const dbPool = require('../config/database');

// GET All Course Levels
const getAllCourseLevels = async () => {
  const POSTGRESQL_QUERY = 'SELECT * FROM course_level ORDER BY course_level_id';
  const result = await dbPool.query(POSTGRESQL_QUERY);
  return result.rows;
};

// GET Course Level by ID
const getCourseLevelById = async (id) => {
  const POSTGRESQL_QUERY = 'SELECT * FROM course_level WHERE course_level_id = $1';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

// CREATE New Course Level
const createNewCourseLevel = async (body) => {
  const POSTGRESQL_QUERY = `
    INSERT INTO course_level (course_level)
    VALUES ($1)
    RETURNING *
  `;
  // ❌ SEBELUMNYA: body.level_name
  // ✅ DIPERBAIKI: body.course_level
  const result = await dbPool.query(POSTGRESQL_QUERY, [body.course_level]);
  return result.rows[0];
};

// UPDATE Course Level
const updateCourseLevel = async (id, body) => {
  const fields = [];
  const values = [];
  let paramIndex = 1;

  // ❌ SEBELUMNYA: body.level_name
  // ✅ DIPERBAIKI: body.course_level
  if (body.course_level !== undefined) {
    fields.push(`course_level = $${paramIndex}`);
    values.push(body.course_level);
    paramIndex++;
  }

  if (fields.length === 0) {
    return null;
  }

  values.push(id);

  const POSTGRESQL_QUERY = `
    UPDATE course_level
    SET ${fields.join(', ')}
    WHERE course_level_id = $${paramIndex}
    RETURNING *
  `;

  const result = await dbPool.query(POSTGRESQL_QUERY, values);
  return result.rows[0] || null;
};

// DELETE Course Level
const deleteCourseLevel = async (id) => {
  const POSTGRESQL_QUERY = 'DELETE FROM course_level WHERE course_level_id = $1 RETURNING *';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

module.exports = {
  getAllCourseLevels,
  getCourseLevelById,
  createNewCourseLevel,
  updateCourseLevel,
  deleteCourseLevel,
};
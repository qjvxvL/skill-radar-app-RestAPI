const dbPool = require('../config/database');

// GET All Courses
const getAllCourses = async () => {
  const POSTGRESQL_QUERY = `
    SELECT
      c.course_id,
      c.learning_path_id,
      c.course_level_id,
      c.course_name,
      c.hours_to_study,
      lp.learning_path_name,
      cl.course_level
    FROM course c
    LEFT JOIN learning_path lp ON c.learning_path_id = lp.learning_path_id
    LEFT JOIN course_level cl ON c.course_level_id = cl.course_level_id
    ORDER BY c.course_id
  `;

  const result = await dbPool.query(POSTGRESQL_QUERY);
  return result.rows;
};

// GET Course by ID
const getCourseById = async (id) => {
  const POSTGRESQL_QUERY = `
    SELECT
      c.course_id,
      c.learning_path_id,
      c.course_level_id,
      c.course_name,
      c.hours_to_study,
      lp.learning_path_name,
      cl.course_level
    FROM course c
    LEFT JOIN learning_path lp ON c.learning_path_id = lp.learning_path_id
    LEFT JOIN course_level cl ON c.course_level_id = cl.course_level_id
    WHERE c.course_id = $1
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

// GET Courses by Learning Path ID
const getCoursesByLearningPathId = async (learningPathId) => {
  const POSTGRESQL_QUERY = `
    SELECT
      c.course_id,
      c.learning_path_id,
      c.course_level_id,
      c.course_name,
      c.hours_to_study,
      lp.learning_path_name,
      cl.course_level
    FROM course c
    LEFT JOIN learning_path lp ON c.learning_path_id = lp.learning_path_id
    LEFT JOIN course_level cl ON c.course_level_id = cl.course_level_id
    WHERE c.learning_path_id = $1
    ORDER BY c.course_id
  `;
  // ❌ SEBELUMNYA: cl.level_name
  // ✅ DIPERBAIKI: cl.course_level
  const result = await dbPool.query(POSTGRESQL_QUERY, [learningPathId]);
  return result.rows;
};

// CREATE New Course
const createNewCourse = async (body) => {
  const POSTGRESQL_QUERY = `
    INSERT INTO course (learning_path_id, course_level_id, course_name, hours_to_study)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  // ✅ DITAMBAHKAN: hours_to_study
  const result = await dbPool.query(POSTGRESQL_QUERY, [
    body.learning_path_id,
    body.course_level_id,
    body.course_name,
    body.hours_to_study || null // optional, default null jika tidak ada
  ]);
  return result.rows[0];
};

// UPDATE Course
const updateCourse = async (id, body) => {
  const fields = [];
  const values = [];
  let paramIndex = 1;

  if (body.learning_path_id !== undefined) {
    fields.push(`learning_path_id = $${paramIndex}`);
    values.push(body.learning_path_id);
    paramIndex++;
  }

  if (body.course_level_id !== undefined) {
    fields.push(`course_level_id = $${paramIndex}`);
    values.push(body.course_level_id);
    paramIndex++;
  }

  if (body.course_name !== undefined) {
    fields.push(`course_name = $${paramIndex}`);
    values.push(body.course_name);
    paramIndex++;
  }

  // ✅ DITAMBAHKAN: hours_to_study
  if (body.hours_to_study !== undefined) {
    fields.push(`hours_to_study = $${paramIndex}`);
    values.push(body.hours_to_study);
    paramIndex++;
  }

  if (fields.length === 0) {
    return null;
  }

  values.push(id);

  const POSTGRESQL_QUERY = `
    UPDATE course
    SET ${fields.join(', ')}
    WHERE course_id = $${paramIndex}
    RETURNING *
  `;

  const result = await dbPool.query(POSTGRESQL_QUERY, values);
  return result.rows[0] || null;
};

// DELETE Course
const deleteCourse = async (id) => {
  const POSTGRESQL_QUERY = 'DELETE FROM course WHERE course_id = $1 RETURNING *';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

module.exports = {
  getAllCourses,
  getCourseById,
  getCoursesByLearningPathId,
  createNewCourse,
  updateCourse,
  deleteCourse,
};
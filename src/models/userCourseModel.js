/* eslint-disable camelcase */
const dbPool = require('../config/database');

// GET All User-Course Enrollments
const getAllUserCourses = async () => {
  const query = `
    SELECT
      uc.user_id,
      uc.course_id,
      uc.enrolled_date,
      uc.completed,
      uc.completed_at,
      u.nama AS user_name,
      c.course_name,
      lp.learning_path_name,
      cl.course_level AS level_name
    FROM user_course uc
    JOIN users u ON uc.user_id = u.user_id
    JOIN course c ON uc.course_id = c.course_id
    JOIN learning_path lp ON c.learning_path_id = lp.learning_path_id
    JOIN course_level cl ON c.course_level_id = cl.course_level_id
    ORDER BY uc.user_id, uc.enrolled_date DESC
  `;
  const result = await dbPool.query(query);
  return result.rows;
};

// GET Courses by User ID
const getCoursesByUserId = async (userId) => {
  const query = `
    SELECT
      c.course_id,
      c.course_name,
      c.hours_to_study,
      lp.learning_path_name,
      cl.course_level AS level_name,
      uc.enrolled_date,
      uc.completed,
      uc.completed_at
    FROM user_course uc
    JOIN course c ON uc.course_id = c.course_id
    JOIN learning_path lp ON c.learning_path_id = lp.learning_path_id
    JOIN course_level cl ON c.course_level_id = cl.course_level_id
    WHERE uc.user_id = $1
    ORDER BY uc.enrolled_date DESC
  `;
  const result = await dbPool.query(query, [userId]);
  return result.rows;
};

// GET Users by Course ID
const getUsersByCourseId = async (courseId) => {
  const query = `
    SELECT
      u.user_id,
      u.nama,
      u.email,
      u.avatar_url,
      uc.enrolled_date,
      uc.completed,
      uc.completed_at
    FROM user_course uc
    JOIN users u ON uc.user_id = u.user_id
    WHERE uc.course_id = $1
    ORDER BY uc.enrolled_date DESC
  `;
  const result = await dbPool.query(query, [courseId]);
  return result.rows;
};

// CREATE User-Course Enrollment (Enroll user to course)
const enrollUserToCourse = async (body) => {
  const { user_id, course_id, enrolled_date } = body;
  const query = `
    INSERT INTO user_course (user_id, course_id, enrolled_date, completed)
    VALUES ($1, $2, COALESCE($3, CURRENT_DATE), FALSE)
    RETURNING *
  `;
  const result = await dbPool.query(query, [user_id, course_id, enrolled_date]);
  return result.rows[0];
};


const markCourseComplete = async (userId, courseId) => {
  const query = `
    UPDATE user_course
    SET completed = TRUE,
        completed_at = NOW()
    WHERE user_id = $1 AND course_id = $2
    RETURNING *
  `;
  const result = await dbPool.query(query, [userId, courseId]);
  return result.rows[0] || null;
};

const markCourseIncomplete = async (userId, courseId) => {
  const query = `
    UPDATE user_course
    SET completed = FALSE,
        completed_at = NULL
    WHERE user_id = $1 AND course_id = $2
    RETURNING *
  `;
  const result = await dbPool.query(query, [userId, courseId]);
  return result.rows[0] || null;
};

const isCourseCompleted = async (userId, courseId) => {
  const query = `
    SELECT completed
    FROM user_course
    WHERE user_id = $1 AND course_id = $2
  `;
  const result = await dbPool.query(query, [userId, courseId]);
  return result.rows[0]?.completed || false;
};

const getUserCourseStats = async (userId) => {
  const query = `
    SELECT
      COUNT(*) AS total_courses,
      COUNT(CASE WHEN completed = TRUE THEN 1 END) AS completed_courses,
      COUNT(CASE WHEN completed = FALSE THEN 1 END) AS in_progress_courses,
      ROUND(
        (COUNT(CASE WHEN completed = TRUE THEN 1 END)::numeric /
         NULLIF(COUNT(*), 0)) * 100,
        2
      ) AS completion_percentage
    FROM user_course
    WHERE user_id = $1
  `;
  const result = await dbPool.query(query, [userId]);
  return result.rows[0];
};

const getCompletedCoursesByUserId = async (userId) => {
  const query = `
    SELECT
      c.course_id,
      c.course_name,
      lp.learning_path_name,
      cl.course_level AS level_name,
      uc.completed_at
    FROM user_course uc
    JOIN course c ON uc.course_id = c.course_id
    JOIN learning_path lp ON c.learning_path_id = lp.learning_path_id
    JOIN course_level cl ON c.course_level_id = cl.course_level_id
    WHERE uc.user_id = $1 AND uc.completed = TRUE
    ORDER BY uc.completed_at DESC
  `;
  const result = await dbPool.query(query, [userId]);
  return result.rows;
};

const getInProgressCoursesByUserId = async (userId) => {
  const query = `
    SELECT
      c.course_id,
      c.course_name,
      lp.learning_path_name,
      cl.course_level AS level_name,
      uc.enrolled_date
    FROM user_course uc
    JOIN course c ON uc.course_id = c.course_id
    JOIN learning_path lp ON c.learning_path_id = lp.learning_path_id
    JOIN course_level cl ON c.course_level_id = cl.course_level_id
    WHERE uc.user_id = $1 AND uc.completed = FALSE
    ORDER BY uc.enrolled_date DESC
  `;
  const result = await dbPool.query(query, [userId]);
  return result.rows;
};

// DELETE User-Course Enrollment (Unenroll user from course)
const unenrollUserFromCourse = async (userId, courseId) => {
  const query = `
    DELETE FROM user_course
    WHERE user_id = $1 AND course_id = $2
    RETURNING *
  `;
  const result = await dbPool.query(query, [userId, courseId]);
  return result.rows[0] || null;
};

module.exports = {
  getAllUserCourses,
  getCoursesByUserId,
  getUsersByCourseId,
  enrollUserToCourse,
  markCourseComplete,
  markCourseIncomplete,
  isCourseCompleted,
  getUserCourseStats,
  getCompletedCoursesByUserId,
  getInProgressCoursesByUserId,
  unenrollUserFromCourse,
};
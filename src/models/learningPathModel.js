const dbPool = require('../config/database');

// GET All Learning Paths
const getAllLearningPaths = async () => {
  const POSTGRESQL_QUERY = 'SELECT * FROM learning_path ORDER BY learning_path_id';
  const result = await dbPool.query(POSTGRESQL_QUERY);
  return result.rows;
};

// GET Learning Path by ID
const getLearningPathById = async (id) => {
  const POSTGRESQL_QUERY = 'SELECT * FROM learning_path WHERE learning_path_id = $1';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

// CREATE New Learning Path
const createNewLearningPath = async (body) => {
  const POSTGRESQL_QUERY = `
    INSERT INTO learning_path (learning_path_id, learning_path_name)
    VALUES ($1, $2)
    RETURNING *
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY, [
    body.learning_path_id,
    body.learning_path_name
  ]);
  return result.rows[0];
};

// UPDATE Learning Path
const updateLearningPath = async (id, body) => {
  const fields = [];
  const values = [];
  let paramIndex = 1;

  if (body.learning_path_name !== undefined) {
    fields.push(`learning_path_name = $${paramIndex}`);
    values.push(body.learning_path_name);
    paramIndex++;
  }

  if (fields.length === 0) {
    return null;
  }

  values.push(id);

  const POSTGRESQL_QUERY = `
    UPDATE learning_path
    SET ${fields.join(', ')}
    WHERE learning_path_id = $${paramIndex}
    RETURNING *
  `;

  const result = await dbPool.query(POSTGRESQL_QUERY, values);
  return result.rows[0] || null;
};

// DELETE Learning Path
const deleteLearningPath = async (id) => {
  const POSTGRESQL_QUERY = 'DELETE FROM learning_path WHERE learning_path_id = $1 RETURNING *';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

module.exports = {
  getAllLearningPaths,
  getLearningPathById,
  createNewLearningPath,
  updateLearningPath,
  deleteLearningPath,
};
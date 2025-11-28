const dbPool = require('../config/database');

// GET All Users
const getAllUsers = async () => {
  const POSTGRESQL_QUERY = 'SELECT * FROM users';
  const result = await dbPool.query(POSTGRESQL_QUERY);
  return result.rows;
};

// GET User by ID
const getUserById = async (id) => {
  const POSTGRESQL_QUERY = 'SELECT * FROM users WHERE user_id = $1';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

// CREATE New User
const createNewUser = async (body) => {
  const POSTGRESQL_QUERY = `
    INSERT INTO users (nama, email, avatar_url)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY, [
    body.nama,
    body.email,
    body.avatar_url
  ]);
  return result.rows[0];
};

// UPDATE User
const updateUser = async (id, body) => {
  const fields = [];
  const values = [];
  let paramIndex = 1;

  if (body.nama !== undefined) {
    fields.push(`nama = $${paramIndex}`);
    values.push(body.nama);
    paramIndex++;
  }

  if (body.email !== undefined) {
    fields.push(`email = $${paramIndex}`);
    values.push(body.email);
    paramIndex++;
  }

  if (body.avatar_url !== undefined) {
    fields.push(`avatar_url = $${paramIndex}`);
    values.push(body.avatar_url);
    paramIndex++;
  }

  if (fields.length === 0) {
    return null;
  }

  values.push(id);

  const POSTGRESQL_QUERY = `
    UPDATE users
    SET ${fields.join(', ')}
    WHERE user_id = $${paramIndex}
    RETURNING *
  `;

  const result = await dbPool.query(POSTGRESQL_QUERY, values);
  return result.rows[0] || null;
};

// DELETE User
const deleteUser = async (id) => {
  const POSTGRESQL_QUERY = 'DELETE FROM users WHERE user_id = $1 RETURNING *';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

module.exports = {
  getAllUsers,
  getUserById,
  createNewUser,
  updateUser,
  deleteUser,
};
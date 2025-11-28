const dbPool = require('../config/database');

// GET All Skills
const getAllSkills = async () => {
  const POSTGRESQL_QUERY = 'SELECT * FROM skill ORDER BY skill_id';
  const result = await dbPool.query(POSTGRESQL_QUERY);
  return result.rows;
};

// GET Skill by ID
const getSkillById = async (id) => {
  const POSTGRESQL_QUERY = 'SELECT * FROM skill WHERE skill_id = $1';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

// CREATE New Skill
const createNewSkill = async (body) => {
  const POSTGRESQL_QUERY = `
    INSERT INTO skill (skill_name)
    VALUES ($1)
    RETURNING *
  `;
  const result = await dbPool.query(POSTGRESQL_QUERY, [body.skill_name]);
  return result.rows[0];
};

// UPDATE Skill
const updateSkill = async (id, body) => {
  const fields = [];
  const values = [];
  let paramIndex = 1;

  if (body.skill_name !== undefined) {
    fields.push(`skill_name = $${paramIndex}`);
    values.push(body.skill_name);
    paramIndex++;
  }

  if (fields.length === 0) {
    return null;
  }

  values.push(id);

  const POSTGRESQL_QUERY = `
    UPDATE skill
    SET ${fields.join(', ')}
    WHERE skill_id = $${paramIndex}
    RETURNING *
  `;

  const result = await dbPool.query(POSTGRESQL_QUERY, values);
  return result.rows[0] || null;
};

// DELETE Skill
const deleteSkill = async (id) => {
  const POSTGRESQL_QUERY = 'DELETE FROM skill WHERE skill_id = $1 RETURNING *';
  const result = await dbPool.query(POSTGRESQL_QUERY, [id]);
  return result.rows[0] || null;
};

module.exports = {
  getAllSkills,
  getSkillById,
  createNewSkill,
  updateSkill,
  deleteSkill,
};
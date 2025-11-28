const { Pool } = require('pg');
require('dotenv').config();
const dbPool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  max: process.env.DB_POOL_MAX || 10,
});

// Test the database connection
dbPool.connect((err, client, release) => {
  if (err) {
    console.error('Error connecting to database:', err.stack);
  } else {
    console.log('Database connected successfully!');
    release();
  }
});

module.exports = dbPool;

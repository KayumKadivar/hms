const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const connectDB = async () => {
  const client = await pool.connect();

  try {
    const res = await client.query(
      'SELECT current_database(), inet_server_addr()',
    );
    const { current_database: database, inet_server_addr: address } =
      res.rows[0];
    const port = Number(process.env.DB_PORT) || 5432;

    console.log(`PostgreSQL Connected: ${address}:${port}/${database}`);
  } finally {
    client.release();
  }
};

module.exports = { pool, connectDB };
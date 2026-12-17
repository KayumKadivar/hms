const { pool } = require("../db/db");

const findUserByUsername = async (username) => {
  const query = `
    SELECT id, username, password_hash, branch_id, role_id
    FROM users
    WHERE username = $1;
  `;
  const { rows } = await pool.query(query, [username]);
  return rows[0];
};

const createUser  = async ({ username, password_hash, branch_id, role_id, code }) => {
  const result = await pool.query(
    `INSERT INTO users (username, password_hash, branch_id, role_id, code)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, username, branch_id, role_id, code`,
  );
  const values = [username, password_hash, branch_id, role_id, code];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

module.exports = { findUserByUsername, createUser};

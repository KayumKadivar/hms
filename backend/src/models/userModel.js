const { pool } = require('../db/db');

const findUserByUsername = async (username) => {
  const result = await pool.query(
    `SELECT u.id, u.username, u.password_hash, u.branch_id, u.is_active, r.name AS role
     FROM users u
     JOIN roles r ON u.role_id = r.id
     WHERE u.username = $1`,
    [username]
  );
  return result.rows[0];
};

module.exports = { findUserByUsername };
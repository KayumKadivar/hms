const { pool } = require("../db/db");

const findUserByUsername = async (username) => {
  const query = `
    SELECT
      users.id,
      users.username,
      users.password_hash,
      users.branch_id,
      users.role_id,
      users.is_active,
      roles.name AS role
    FROM users
    JOIN roles ON roles.id = users.role_id
    WHERE users.username = $1;
  `;
  const { rows } = await pool.query(query, [username]);
  return rows[0];
};

const findUserByCode = async (code) => {
  const query = `
    SELECT id, username, code
    FROM users
    WHERE code = $1;
  `;
  const { rows } = await pool.query(query, [code]);
  return rows[0];
};

const createUser = async ({
  username,
  password_hash,
  branch_id,
  role_id,
  code,
}) => {
  const query = `
    INSERT INTO users (username, password_hash, branch_id, role_id, code)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, username, branch_id, role_id, code;
  `;
  const values = [username, password_hash, branch_id, role_id, code];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

const getAllUser = async ({ role, branch_id }) => {
  const isSuperAdmin = role === "super_admin";

  const query = `
    SELECT
      users.id,
      users.username,
      users.code,
      users.branch_id,
      users.role_id,
      roles.name AS role,
      users.create_at,
      users.update_at,
      branches.name AS branch,
      p.first_name,
      p.last_name,
      p.primary_phone AS phone,
      p.email,
      p.gender,
      p.specialization,
      p.qualification,
      p.experience_years,
      p.consulation_fee AS consultation_fee,
      p.joining_date
    FROM users
    LEFT JOIN roles ON roles.id = users.role_id
    LEFT JOIN branches ON branches.id = users.branch_id
    LEFT JOIN user_profile p ON p.user_id = users.id
    WHERE users.is_active = TRUE
      ${isSuperAdmin ? "" : "AND users.branch_id = $1 AND roles.name != 'super_admin'"}
    ORDER BY users.id;
  `;

  const values = isSuperAdmin ? [] : [branch_id];
  const { rows } = await pool.query(query, values);
  return rows;
};

const updateUser = async (id, { username, code, branch_id, role_id }) => {
  const query = `
    UPDATE users
    SET username = $1, code = $2, branch_id = $3, role_id = $4
    WHERE id = $5
    RETURNING id, username, code, branch_id, role_id;
  `;
  const values = [username, code, branch_id, role_id, id];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

const deleteUser = async (id) => {
  const query = `
    UPDATE users SET is_active = FALSE
    WHERE id = $1
    RETURNING id;
    `;
  const values = [id];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

const getAllRoles = async () => {
  const query = `
    SELECT id, name
    FROM roles
    WHERE name != 'super_admin'
    ORDER BY id;
  `;
  const { rows } = await pool.query(query);
  return rows;
};

module.exports = {
  findUserByUsername,
  findUserByCode,
  getAllUser,
  createUser,
  getAllRoles,
  updateUser,
  deleteUser,
};

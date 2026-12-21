const { pool } = require("../db/db");

const getAllBranches = async () => {
  const result = await pool.query(
    `SELECT 
      id, 
      name, 
      city, 
      address, 
      create_at, 
      update_at 
    FROM branches 
    WHERE is_active = TRUE 
    ORDER BY name ASC`,
  );
  return result.rows;
};

const createBranch = async ({ name, city, address }) => {
  const result = await pool.query(
    `INSERT INTO branches (name, city, address)
    VALUES($1, $2, $3)
    
    RETURNING *`,
    [name, city, address || null],
  );
  return result.rows[0];
};

const updateBranch = async (id, { name, city, address }) => {
  const result = await pool.query(
    `UPDATE branches
     SET name = $1, city = $2, address = $3
     WHERE id = $4
     RETURNING id, name, city, address`,
    [name, city, address || null, id],
  );
  return result.rows[0];
};

const deleteBranch = async (id) => {
  const result = await pool.query(
    `DELETE FROM branches
     WHERE id = $1
     RETURNING id`,
    [id],
  );
  return result.rows[0];
};

module.exports = { getAllBranches, createBranch, updateBranch, deleteBranch };

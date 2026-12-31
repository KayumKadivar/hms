const { pool } = require("../db/db");

const getAllPatients = async () => {
  const result = await pool.query(
    `SELECT id, patient_code, first_name, last_name, primary_phone, secodary_phone, email, gender, dob, address, create_at 
     FROM patiens 
     ORDER BY id ASC`
  );
  return result.rows;
};

const createPatients = async ({
  patient_code,
  first_name,
  last_name,
  primary_phone,
  secodary_phone,
  email,
  gender,
  dob,
  address,
}) => {
  const result = await pool.query(
    `INSERT INTO patiens (
       patient_code, first_name, last_name, primary_phone, secodary_phone, email, gender, dob, address
     ) 
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
     RETURNING *`,
    [
      patient_code,
      first_name,
      last_name,
      primary_phone,
      secodary_phone || null,
      email || null,
      gender,
      dob,
      address || null,
    ]
  );
  return result.rows[0];
};

const updatePatients = async (
  id,
  {
    patient_code,
    first_name,
    last_name,
    primary_phone,
    secodary_phone,
    email,
    gender,
    dob,
    address,
  }
) => {
  const result = await pool.query(
    `UPDATE patiens 
     SET patient_code = $1,
         first_name = $2,
         last_name = $3,
         primary_phone = $4,
         secodary_phone = $5,
         email = $6,
         gender = $7,
         dob = $8,
         address = $9
     WHERE id = $10
     RETURNING *`,
    [
      patient_code,
      first_name,
      last_name,
      primary_phone,
      secodary_phone || null,
      email || null,
      gender,
      dob,
      address || null,
      id,
    ]
  );
  return result.rows[0];
};

const deletePatients = async (id) => {
  const result = await pool.query(
    `DELETE FROM patiens WHERE id = $1 RETURNING id`,
    [id]
  );
  return result.rows[0];
};

module.exports = {
  getAllPatients,
  createPatients,
  updatePatients,
  deletePatients,
};

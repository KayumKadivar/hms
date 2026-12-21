const { pool } = require('../db/db');

const getProfileByUserId = async (userId) => {
  const query = `
    SELECT
      u.id AS user_id,
      u.username,
      u.code,
      r.name AS role,
      b.name AS branch,
      p.full_name,
      p.phone,
      p.email,
      p.gender,
      p.dob,
      p.address,
      p.specialization,
      p.qualification,
      p.experience_years,
      p.consultation_fee,
      p.joining_date
    FROM users u
    JOIN roles r ON r.id = u.role_id
    LEFT JOIN branches b ON b.id = u.branch_id
    LEFT JOIN user_profiles p ON p.user_id = u.id
    WHERE u.id = $1 AND u.is_active = TRUE;
  `;
  const { rows } = await pool.query(query, [userId]);
  return rows[0];
};

const upsertUserProfile = async (
  userId,
  {
    first_name,
    last_name,
    phone,
    email,
    gender,
    dob,
    address,
    specialization,
    qualification,
    experience_years,
    consultation_fee,
    joining_date,
  }
) => {
  const query = `
    INSERT INTO user_profiles (
      user_id, full_name, phone, email, gender, dob, address,
      specialization, qualification, experience_years, consultation_fee, joining_date
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
    ON CONFLICT (user_id)
    DO UPDATE SET
      first_name = EXCLUDED.first_name,
      last_name = EXCLUDED.last_name,
      phone = EXCLUDED.phone,
      email = EXCLUDED.email,
      gender = EXCLUDED.gender,
      dob = EXCLUDED.dob,
      address = EXCLUDED.address,
      specialization = EXCLUDED.specialization,
      qualification = EXCLUDED.qualification,
      experience_years = EXCLUDED.experience_years,
      consultation_fee = EXCLUDED.consultation_fee,
      joining_date = EXCLUDED.joining_date,
      update_at = CURRENT_TIMESTAMP
    RETURNING *;
  `;

  const values = [
    userId,
    first_name,
    last_name,
    phone,
    email,
    gender,
    dob,
    address,
    specialization,
    qualification,
    experience_years,
    consultation_fee || 0,
    joining_date,
  ];

  const { rows } = await pool.query(query, values);
  return rows[0];
};

module.exports = { getProfileByUserId, upsertUserProfile };
const { pool } = require('./db');

const ROLE_DEFAULTS = {
  super_admin: {
    specialization: 'Hospital Administration',
    qualification: 'MHA, MBA',
    experience_years: 12,
    consultation_fee: 0,
  },
  branch_admin: {
    specialization: 'Operations & Management',
    qualification: 'MBA (Healthcare)',
    experience_years: 8,
    consultation_fee: 0,
  },
  doctor: {
    specialization: 'General Medicine',
    qualification: 'MBBS, MD',
    experience_years: 10,
    consultation_fee: 700,
  },
  receptionist: {
    specialization: 'Front Desk & Patient Care',
    qualification: 'B.Com / BBA',
    experience_years: 3,
    consultation_fee: 0,
  },
  head_nurse: {
    specialization: 'Critical Care Nursing',
    qualification: 'B.Sc Nursing, M.Sc Nursing',
    experience_years: 9,
    consultation_fee: 0,
  },
  nurse: {
    specialization: 'General Ward Nursing',
    qualification: 'B.Sc Nursing',
    experience_years: 4,
    consultation_fee: 0,
  },
  pharmacist: {
    specialization: 'Clinical Pharmacy',
    qualification: 'B.Pharm',
    experience_years: 5,
    consultation_fee: 0,
  },
};

const DOCTOR_SPECIALIZATIONS = [
  'Cardiology',
  'Orthopedics',
  'Pediatrics',
  'Neurology',
  'General Medicine',
  'Dermatology',
];

const FEMALE_NAMES = new Set([
  'priya', 'kavita', 'neha', 'ritu', 'pooja', 'ananya', 'sneha', 'minal',
  'meera', 'komal', 'divya', 'tanvi', 'shruti',
]);

function parseName(username) {
  const cleaned = username.replace(/^Dr\.\s*/i, '').trim();
  const parts = cleaned.split(/\s+/);
  const first_name = parts[0] || username;
  const last_name = parts.slice(1).join(' ') || 'Staff';
  return { first_name, last_name };
}

function guessGender(firstName) {
  return FEMALE_NAMES.has(firstName.toLowerCase()) ? 'female' : 'male';
}

function makeEmail(firstName, lastName, id) {
  const slug = `${firstName}.${lastName}`
    .toLowerCase()
    .replace(/[^a-z0-9.]/g, '')
    .replace(/\.+/g, '.');
  return `${slug}.${id}@hms-hospital.com`;
}

function makePhone(index) {
  return `98${String(10000000 + index * 13791).slice(0, 8)}`;
}

function makeSecondaryPhone(index) {
  return `97${String(20000000 + index * 24683).slice(0, 8)}`;
}

function makeDob(index, role) {
  const baseYear = role === 'doctor' || role === 'super_admin' ? 1982 : role === 'branch_admin' ? 1988 : 1994;
  const year = baseYear + (index % 7);
  const month = String((index % 12) + 1).padStart(2, '0');
  const day = String(((index * 3) % 27) + 1).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function makeJoiningDate(index) {
  const year = 2019 + (index % 6);
  const month = String((index % 12) + 1).padStart(2, '0');
  const day = String(((index * 2) % 25) + 1).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function seedUserProfiles() {
  try {
    const { rows: users } = await pool.query(`
      SELECT
        u.id,
        u.username,
        u.code,
        r.name AS role,
        b.city,
        b.address AS branch_address
      FROM users u
      JOIN roles r ON r.id = u.role_id
      LEFT JOIN branches b ON b.id = u.branch_id
      WHERE u.is_active = TRUE
      ORDER BY u.id
    `);

    let docIndex = 0;
    let count = 0;

    for (let i = 0; i < users.length; i++) {
      const u = users[i];
      const { first_name, last_name } = parseName(u.username);
      const gender = guessGender(first_name);
      const defaults = ROLE_DEFAULTS[u.role] || ROLE_DEFAULTS.receptionist;

      const specialization =
        u.role === 'doctor'
          ? DOCTOR_SPECIALIZATIONS[docIndex++ % DOCTOR_SPECIALIZATIONS.length]
          : defaults.specialization;

      const experience_years = defaults.experience_years + (i % 5);
      const consultation_fee =
        u.role === 'doctor' ? 500 + (docIndex % 4) * 200 : defaults.consultation_fee;

      const address = [u.branch_address || 'Main Road', u.city || 'Ahmedabad', 'India'].join(', ');

      await pool.query(
        `
        INSERT INTO user_profile (
          user_id, first_name, last_name, primary_phone, secondary_phone,
          email, gender, dob, address, specialization, qualification,
          experience_years, consulation_fee, joining_date
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
        ON CONFLICT (user_id)
        DO UPDATE SET
          first_name = EXCLUDED.first_name,
          last_name = EXCLUDED.last_name,
          primary_phone = EXCLUDED.primary_phone,
          secondary_phone = EXCLUDED.secondary_phone,
          email = EXCLUDED.email,
          gender = EXCLUDED.gender,
          dob = EXCLUDED.dob,
          address = EXCLUDED.address,
          specialization = EXCLUDED.specialization,
          qualification = EXCLUDED.qualification,
          experience_years = EXCLUDED.experience_years,
          consulation_fee = EXCLUDED.consulation_fee,
          joining_date = EXCLUDED.joining_date,
          update_at = CURRENT_TIMESTAMP
        `,
        [
          u.id,
          first_name,
          last_name,
          makePhone(i + 1),
          makeSecondaryPhone(i + 1),
          makeEmail(first_name, last_name, u.id),
          gender,
          makeDob(i + 1, u.role),
          address,
          specialization,
          defaults.qualification,
          experience_years,
          consultation_fee,
          makeJoiningDate(i + 1),
        ]
      );
      count++;
    }

    console.log(`Seeded/updated profiles for ${count} active users.`);
  } catch (err) {
    console.error('Error seeding user profiles:', err);
  } finally {
    await pool.end();
  }
}

seedUserProfiles();

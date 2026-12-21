const bcrypt = require('bcrypt');
const { pool } = require('./db');

const BRANCHES = [
  { name: 'Main Hospital', city: 'Ahmedabad', address: 'SG Highway' },
  { name: 'Rajkot HMS', city: 'Rajkot', address: 'Kalawad Road' },
  { name: 'Surat Care', city: 'Surat', address: 'Ring Road' },
  { name: 'Vadodara Med', city: 'Vadodara', address: 'Alkapuri' },
  { name: 'Mumbai Central', city: 'Mumbai', address: 'Andheri West' },
];

const USERS_BY_BRANCH = {
  'Main Hospital': [
    { role: 'branch_admin', username: 'Aarav Patel', code: 'AHM-ADM-01' },
    { role: 'doctor', username: 'Dr. Rohan Mehta', code: 'AHM-DOC-01' },
    { role: 'receptionist', username: 'Priya Shah', code: 'AHM-REC-01' },
    { role: 'nurse', username: 'Kavita Desai', code: 'AHM-NUR-01' },
    { role: 'pharmacist', username: 'Karan Joshi', code: 'AHM-PHA-01' },
  ],
  'Rajkot HMS': [
    { role: 'branch_admin', username: 'Siddharth Jadeja', code: 'RAJ-ADM-01' },
    { role: 'doctor', username: 'Dr. Neha Parmar', code: 'RAJ-DOC-01' },
    { role: 'receptionist', username: 'Ritu Chauhan', code: 'RAJ-REC-01' },
    { role: 'nurse', username: 'Pooja Rathod', code: 'RAJ-NUR-01' },
    { role: 'pharmacist', username: 'Harshil Gohil', code: 'RAJ-PHA-01' },
  ],
  'Surat Care': [
    { role: 'branch_admin', username: 'Vivek Modi', code: 'SUR-ADM-01' },
    { role: 'doctor', username: 'Dr. Ananya Kapadia', code: 'SUR-DOC-01' },
    { role: 'receptionist', username: 'Sneha Tailor', code: 'SUR-REC-01' },
    { role: 'nurse', username: 'Minal Rana', code: 'SUR-NUR-01' },
    { role: 'pharmacist', username: 'Dhruv Panchal', code: 'SUR-PHA-01' },
  ],
  'Vadodara Med': [
    { role: 'branch_admin', username: 'Nikhil Trivedi', code: 'VAD-ADM-01' },
    { role: 'doctor', username: 'Dr. Meera Bhatt', code: 'VAD-DOC-01' },
    { role: 'receptionist', username: 'Komal Soni', code: 'VAD-REC-01' },
    { role: 'nurse', username: 'Divya Barot', code: 'VAD-NUR-01' },
    { role: 'pharmacist', username: 'Yashwant Amin', code: 'VAD-PHA-01' },
  ],
  'Mumbai Central': [
    { role: 'branch_admin', username: 'Aditya Kulkarni', code: 'MUM-ADM-01' },
    { role: 'doctor', username: 'Dr. Sameer Nair', code: 'MUM-DOC-01' },
    { role: 'receptionist', username: 'Tanvi Deshmukh', code: 'MUM-REC-01' },
    { role: 'nurse', username: 'Shruti Sawant', code: 'MUM-NUR-01' },
    { role: 'pharmacist', username: 'Omkar Shetty', code: 'MUM-PHA-01' },
  ],
};

async function seedDemoData() {
  try {
    // Remove previous placeholder demo codes if present
    await pool.query(
      `DELETE FROM users WHERE code ~ '^(AHM|RAJ|SUR|VAD|MUM)_(ADM|DOC|REC|NUR|PHA)$'`
    );

    const rolesRes = await pool.query('SELECT id, name FROM roles');
    const roleMap = Object.fromEntries(rolesRes.rows.map((r) => [r.name, r.id]));

    const passwordHash = await bcrypt.hash('password123', 10);

    for (const b of BRANCHES) {
      let branchRes = await pool.query(
        'SELECT id FROM branches WHERE name = $1 LIMIT 1',
        [b.name]
      );

      if (!branchRes.rows[0]) {
        branchRes = await pool.query(
          `INSERT INTO branches (name, city, address)
           VALUES ($1, $2, $3)
           RETURNING id`,
          [b.name, b.city, b.address]
        );
      }

      const branchId = branchRes.rows[0].id;
      const users = USERS_BY_BRANCH[b.name] || [];

      for (const u of users) {
        const roleId = roleMap[u.role];
        if (!roleId) continue;

        const existing = await pool.query(
          'SELECT id FROM users WHERE code = $1 LIMIT 1',
          [u.code]
        );

        if (!existing.rows[0]) {
          await pool.query(
            `INSERT INTO users (username, code, password_hash, role_id, branch_id)
             VALUES ($1, $2, $3, $4, $5)`,
            [u.username, u.code, passwordHash, roleId, branchId]
          );
        }
      }
    }

    console.log('Seeded 5 branches and 25 users with proper names and codes (password: password123)');
  } catch (err) {
    console.error('Demo seed error:', err);
  } finally {
    await pool.end();
  }
}

seedDemoData();

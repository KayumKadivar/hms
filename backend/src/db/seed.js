const bcrypt = require('bcrypt');
const { pool } = require('./db');

async function seed() {
  try {
    const adminPassword = process.env.SEED_ADMIN_PASSWORD;

    if (!adminPassword) {
      throw new Error('SEED_ADMIN_PASSWORD is required');
    }

    // 1. Default branch insert karein
    const branchName = 'Main Hospital';
    let branchRes = await pool.query(
      'SELECT id FROM branches WHERE name = $1 ORDER BY id LIMIT 1',
      [branchName],
    );

    if (!branchRes.rows[0]) {
      branchRes = await pool.query(
        `INSERT INTO branches (name, city, address)
         VALUES ($1, 'Ahmedabad', 'SG Highway')
         ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
         RETURNING id`,
        [branchName],
      );
    }

    const branchId = branchRes.rows[0]?.id;

    if (!branchId) {
      throw new Error('Could not determine the default branch ID');
    }

    // 2. Admin password hash karein
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    // 3. Super Admin user insert karein
    await pool.query(
      `INSERT INTO users (username, code, password_hash, role_id, branch_id)
       VALUES (
         'admin',
         'ADMIN001',
         $1,
         (SELECT id FROM roles WHERE name = 'super_admin'),
         $2
       )
       ON CONFLICT (username) DO NOTHING`,
      [passwordHash, branchId]
    );

    console.log('Seed completed for admin user');
  } catch (err) {
    console.error('Seed error:', err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seed();
const bcrypt = require('bcrypt');
const { pool } = require('./db');

async function seed() {
  try {
    const adminPassword = process.env.SEED_ADMIN_PASSWORD;

    if (!adminPassword) {
      throw new Error('SEED_ADMIN_PASSWORD is required');
    }

    // 1. Ensure the super admin role exists
    let roleRes = await pool.query(
      'SELECT id FROM roles WHERE name = $1 ORDER BY id LIMIT 1',
      ['super_admin'],
    );

    if (!roleRes.rows[0]) {
      roleRes = await pool.query(
        'INSERT INTO roles (name) VALUES ($1) RETURNING id',
        ['super_admin'],
      );
    }

    const roleId = roleRes.rows[0]?.id;

    if (!roleId) {
      throw new Error('Could not determine the super admin role ID');
    }

    // 2. Ensure the default branch exists
    const branchName = 'Main Hospital';
    let branchRes = await pool.query(
      'SELECT id FROM branches WHERE name = $1 ORDER BY id LIMIT 1',
      [branchName],
    );

    if (!branchRes.rows[0]) {
      branchRes = await pool.query(
        `INSERT INTO branches (name, city, address)
         VALUES ($1, 'Ahmedabad', 'SG Highway')
         RETURNING id`,
        [branchName],
      );
    }

    const branchId = branchRes.rows[0]?.id;

    if (!branchId) {
      throw new Error('Could not determine the default branch ID');
    }

    // 3. Hash the admin password
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    // 4. Create the super admin only when neither its username nor code exists
    const adminRes = await pool.query(
      `SELECT id FROM users
       WHERE username = $1 OR code = $2
       ORDER BY id
       LIMIT 1`,
      ['admin', 'ADMIN001'],
    );

    if (!adminRes.rows[0]) {
      await pool.query(
        `INSERT INTO users (username, code, password_hash, role_id, branch_id)
         VALUES ('admin', 'ADMIN001', $1, $2, $3)`,
        [passwordHash, roleId, branchId],
      );
    }

    console.log('Seed completed for admin user');
  } catch (err) {
    console.error('Seed error:', err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seed();
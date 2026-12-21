-- 1. Branches table
CREATE TABLE IF NOT EXISTS branches (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  city VARCHAR(100) NOT NULL,
  address TEXT,
  create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  update_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Roles table
CREATE TABLE IF NOT EXISTS roles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL
);

-- 3. User Table 
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role_id INT NOT NULL REFERENCES roles(id),
  branch_id INT NOT NULL REFERENCES branches(id),
  is_active BOOLEAN DEFAULT TRUE,
  create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  update_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Default roles insert karein
INSERT INTO roles (name) VALUES
  ('super_admin'),
  ('branch_admin'),
  ('doctor'),
  ('receptionist'),
  ('head_nurse'),
  ('nurse'),
  ('pharmacist')
ON CONFLICT (name) DO NOTHING;

ALTER TABLE branches ADD COLUMN is_active BOOLEAN DEFAULT TRUE;
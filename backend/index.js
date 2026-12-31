const express = require('express');
require('dotenv').config();
const { pool, connectDB } = require('./src/db/db');

const authRoutes = require('./src/routes/authRoutes');
const branchRoutes = require('./src/routes/branchRoutes');
const userRoutes = require('./src/routes/userRoutes');
const patientsRoutes = require('./src/routes/patientsRoutes');

const app = express();
const PORT = process.env.PORT || 4242;

app.use(express.json());
const { apiLogger, errorLogger } = require('./src/middleware/loggerMiddleware');
app.use(apiLogger);

app.use('/api/auth', authRoutes);
app.use('/api/branches', branchRoutes);
app.use('/api/users', userRoutes);
app.use('/api/patients', patientsRoutes);

app.get('/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ status: 'ok', dbTime: result.rows[0].now });
  } catch (err) {
    console.error('Database connection error:', err.message);
    res.status(500).json({ status: 'error', message: 'Database connection failed' });
  }
});

app.use(errorLogger);

const startServer = async () => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required');
  }

  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error(`Server startup error: ${error.message}`);
  process.exitCode = 1;
});

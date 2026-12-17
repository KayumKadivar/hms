const express = require('express');
const router = express.Router();
const { createNewUser } = require('../controllers/userController');
const { authenticate  } = require('../middleware/authMiddleware');

router.post('/create-user', authenticate, createNewUser);

module.exports = router;

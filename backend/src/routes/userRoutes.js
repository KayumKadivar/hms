const express = require('express');
const router = express.Router();
const { getUsers, createNewUser, getRoles, editUser, removeUser } = require('../controllers/userController');
const { authenticate } = require('../middleware/authMiddleware');

router.get('/get-user', authenticate, getUsers);
router.post('/create-user', authenticate, createNewUser);
router.get('/roles', authenticate, getRoles);
router.put('/edit-user/:id', authenticate, editUser);
router.delete('/delete-user/:id', authenticate, removeUser)

module.exports = router;
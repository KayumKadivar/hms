const express = require('express');
const router = express.Router();
const { getUsers, createNewUser, getRoles, editUser, removeUser } = require('../controllers/userController');
const { saveUserProfile, getUserProfile} = require('../controllers/userProfileController');
const { authenticate } = require('../middleware/authMiddleware');

router.get('/get-user', authenticate, getUsers);
router.post('/create-user', authenticate, createNewUser);
router.get('/roles', authenticate, getRoles);
router.put('/edit-user/:id', authenticate, editUser);
router.delete('/delete-user/:id', authenticate, removeUser);
router.get('/:id/user-profile', authenticate, getUserProfile);
router.put('/:id/user-profile', authenticate, saveUserProfile);

module.exports = router;
const express = require('express');
const router = express.Router();
const {
    register,
    login,
    getProfile,
    updateProfile,
    getUsers,
    deleteUser
} = require('../controllers/authController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);

// Admin routes
router.get('/users', auth, admin, getUsers);
router.delete('/users/:id', auth, admin, deleteUser);

module.exports = router;
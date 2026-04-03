const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authController');
const { getAllUsers, toggleUserStatus } = require('../controllers/userController');

const { protect, authorize } = require('../controllers/authMiddleware');

// Public auth routes
router.post('/register', register);
router.post('/login', login);

// Admin-only user management routes
router.get('/users', protect, authorize('admin'), getAllUsers);
router.patch('/users/:id/status', protect, authorize('admin'), toggleUserStatus);

module.exports = router;
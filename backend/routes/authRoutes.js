const express = require('express');
const router = express.Router();

const {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  deactivateAccount,
  getUserStats
} = require('../controllers/authController');

const { authMiddleware, updateLastLogin } = require('../middleware/auth');
const { userValidation } = require('../utils/validation');

// @route   POST /api/auth/register
// @desc    Register new user
// @access  Public
router.post('/register', ...userValidation.register, register);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', ...userValidation.login, login);

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', authMiddleware, updateLastLogin, getMe);

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', authMiddleware, ...userValidation.updateProfile, updateProfile);

// @route   PUT /api/auth/change-password
// @desc    Change user password
// @access  Private
router.put('/change-password', authMiddleware, ...userValidation.changePassword, changePassword);

// @route   GET /api/auth/stats
// @desc    Get user statistics
// @access  Private
router.get('/stats', authMiddleware, getUserStats);

// @route   PUT /api/auth/deactivate
// @desc    Deactivate user account
// @access  Private
router.put('/deactivate', authMiddleware, deactivateAccount);

module.exports = router; 
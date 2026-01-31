const express = require('express');
const router = express.Router();
const { register, login, checkUser } = require('../controllers/authController');

// @route   POST api/auth/register
// @desc    Register user
// @access  Public
router.post('/register', register);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', login);

// @route   GET api/auth/check-user/:id
// @desc    Get user name by ID (for valid parent check)
// @access  Public
router.get('/check-user/:id', checkUser);

module.exports = router;

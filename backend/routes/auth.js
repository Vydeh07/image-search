const express = require('express');
const passport = require('passport');
const router = express.Router();
const { getMe, logout } = require('../controllers/authController');

// @desc    Auth with Google
// @route   GET /api/auth/google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// @desc    Google auth callback
// @route   GET /api/auth/google/callback
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: 'http://localhost:3000' }),
  (req, res) => {
    res.redirect('http://localhost:3000/dashboard'); // Redirect to frontend dashboard
  }
);

// --- Add Facebook and GitHub routes similarly ---

// @desc    Get logged in user
// @route   GET /api/auth/me
router.get('/me', getMe);

// @desc    Logout user
// @route   GET /api/auth/logout
router.get('/logout', logout);

module.exports = router;
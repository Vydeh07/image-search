const express = require('express');
const router = express.Router();
const { postSearch, getTopSearches, getHistory } = require('../controllers/searchController');
const { ensureAuth } = require('../middleware/authMiddleware');

// All routes here are protected
router.use(ensureAuth);

// @desc    Perform a search
// @route   POST /api/search
router.post('/search', postSearch);

// @desc    Get top 5 searches
// @route   GET /api/top-searches
router.get('/top-searches', getTopSearches);

// @desc    Get user's search history
// @route   GET /api/history
router.get('/history', getHistory);

module.exports = router;
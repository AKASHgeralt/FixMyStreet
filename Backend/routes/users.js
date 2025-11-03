const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/userController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// @route   GET /api/users/dashboard/stats
// @desc    Get user dashboard statistics
// @access  Private
router.get('/dashboard/stats', getDashboardStats);

module.exports = router;






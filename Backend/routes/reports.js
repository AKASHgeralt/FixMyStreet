const express = require('express');
const router = express.Router();
const {
  createReport,
  getUserReports,
  getReportById,
  updateReportStatus,
  deleteReport
} = require('../controllers/reportController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes require authentication
router.use(auth);

// @route   POST /api/reports
// @desc    Create new report
// @access  Private
router.post('/', upload.single('image'), createReport);

// @route   GET /api/reports
// @desc    Get all reports for logged-in user
// @access  Private
router.get('/', getUserReports);

// @route   GET /api/reports/:id
// @desc    Get single report by ID
// @access  Private
router.get('/:id', getReportById);

// @route   PUT /api/reports/:id
// @desc    Update report status
// @access  Private
router.put('/:id', updateReportStatus);

// @route   DELETE /api/reports/:id
// @desc    Delete report
// @access  Private
router.delete('/:id', deleteReport);

module.exports = router;






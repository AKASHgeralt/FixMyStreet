const express = require('express');
const router = express.Router();
const govAuth = require('../middleware/govAuth');
const { listAllReports, requestVerification, getReportByIdAdmin } = require('../controllers/reportController');

// All admin routes are protected and require government role
router.use(govAuth);

// GET /api/admin/reports - list all reports
router.get('/reports', listAllReports);

// GET /api/admin/reports/:id - get one report
router.get('/reports/:id', getReportByIdAdmin);

// PUT /api/admin/reports/:id/request-verification - send verification notification
router.put('/reports/:id/request-verification', requestVerification);

module.exports = router;



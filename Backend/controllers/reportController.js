const { Report, User, Notification } = require('../models');
const path = require('path');

// Create new report
const createReport = async (req, res) => {
  try {
    const { title, description, location, latitude, longitude, priority } = req.body;
    const userId = req.user.id;

    // Validation
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }

    // Handle image upload
    let imageUrl = null;
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    // Parse location if it contains coordinates
    let lat = latitude ? parseFloat(latitude) : null;
    let lng = longitude ? parseFloat(longitude) : null;
    
    // If location string contains coordinates, parse them
    if (location && !lat && !lng) {
      const coordMatch = location.match(/(-?\d+\.?\d*),\s*(-?\d+\.?\d*)/);
      if (coordMatch) {
        lat = parseFloat(coordMatch[1]);
        lng = parseFloat(coordMatch[2]);
      }
    }

    // Create report
    const report = await Report.create({
      userId,
      title,
      description,
      location,
      latitude: lat,
      longitude: lng,
      imageUrl,
      priority: priority || 'medium',
      status: 'pending'
    });

    // Fetch report with user details
    const reportWithUser = await Report.findByPk(report.id, {
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email']
      }]
    });

    res.status(201).json({
      success: true,
      message: 'Report created successfully',
      report: reportWithUser
    });
  } catch (error) {
    console.error('Create report error:', error);
    
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors.map(e => e.message)
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating report'
    });
  }
};

// Get all reports for logged-in user
const getUserReports = async (req, res) => {
  try {
    const userId = req.user.id;

    const reports = await Report.findAll({
      where: { userId },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      count: reports.length,
      reports
    });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching reports'
    });
  }
};

// Get single report by ID
const getReportById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const report = await Report.findOne({
      where: { id, userId },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email']
      }]
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.json({
      success: true,
      report
    });
  } catch (error) {
    console.error('Get report error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching report'
    });
  }
};

// Update report status (admin/owner)
const updateReportStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, priority } = req.body;
    const userId = req.user.id;

    const report = await Report.findOne({
      where: { id, userId }
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found or you do not have permission'
      });
    }

    // Update only allowed fields
    if (status) {
      if (!['pending', 'in-progress', 'resolved'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status. Must be: pending, in-progress, or resolved'
        });
      }
      report.status = status;
    }

    if (priority) {
      if (!['low', 'medium', 'high'].includes(priority)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid priority. Must be: low, medium, or high'
        });
      }
      report.priority = priority;
    }

    await report.save();

    // Fetch updated report
    const updatedReport = await Report.findByPk(id, {
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email']
      }]
    });

    res.json({
      success: true,
      message: 'Report updated successfully',
      report: updatedReport
    });
  } catch (error) {
    console.error('Update report error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating report'
    });
  }
};

// Delete report (owner only)
const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const report = await Report.findOne({
      where: { id, userId }
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found or you do not have permission'
      });
    }

    // Delete associated image file if exists
    if (report.imageUrl) {
      const fs = require('fs');
      const path = require('path');
      const imagePath = path.join(__dirname, '..', report.imageUrl);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await report.destroy();

    res.json({
      success: true,
      message: 'Report deleted successfully'
    });
  } catch (error) {
    console.error('Delete report error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting report'
    });
  }
};

exports.createReport = createReport;
exports.getUserReports = getUserReports;
exports.getReportById = getReportById;
exports.updateReportStatus = updateReportStatus;
exports.deleteReport = deleteReport;

// Government-only: list all reports with user info
exports.listAllReports = async (req, res) => {
  try {
    const reports = await Report.findAll({
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email']
      }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, count: reports.length, reports });
  } catch (error) {
    console.error('List all reports error:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching reports' });
  }
};

// Government-only: send verification request notification to report owner
exports.requestVerification = async (req, res) => {
  try {
    const { id } = req.params;
    const report = await Report.findByPk(id);
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }

    await Notification.create({
      userId: report.userId,
      reportId: report.id,
      type: 'status-update',
      message: `Verification requested for your report "${report.title}". Please confirm if the work has been completed.`,
      status: report.status,
      read: false
    });

    res.json({ success: true, message: 'Verification request sent' });
  } catch (error) {
    console.error('Request verification error:', error);
    res.status(500).json({ success: false, message: 'Server error while sending verification request' });
  }
};

// Government-only: get single report by id with user info
exports.getReportByIdAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const report = await Report.findByPk(id, {
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email']
      }]
    });
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }
    res.json({ success: true, report });
  } catch (error) {
    console.error('Admin get report error:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching report' });
  }
};


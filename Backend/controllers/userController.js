const { Report, Notification } = require('../models');

// Get user dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get all reports for the user
    const reports = await Report.findAll({
      where: { userId },
      attributes: ['status']
    });

    // Calculate statistics
    const totalReports = reports.length;
    const pending = reports.filter(r => r.status === 'pending').length;
    const inProgress = reports.filter(r => r.status === 'in-progress').length;
    const resolved = reports.filter(r => r.status === 'resolved').length;

    // Get recent reports (last 4)
    const recentReports = await Report.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
      limit: 4,
      attributes: ['id', 'title', 'status', 'priority', 'createdAt']
    });

    res.json({
      success: true,
      stats: {
        totalReports,
        pending,
        inProgress,
        resolved
      },
      recentReports
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching dashboard statistics'
    });
  }
};

exports.getDashboardStats = getDashboardStats;


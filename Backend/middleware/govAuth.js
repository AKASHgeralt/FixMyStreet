const jwt = require('jsonwebtoken');
const { GovernmentUser } = require('../models');

module.exports = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-this-in-production');
    if (decoded.type !== 'government' || !decoded.govId) {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }
    const gov = await GovernmentUser.findByPk(decoded.govId);
    if (!gov) {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }
    req.govUser = gov;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, message: 'Token expired' });
    }
    res.status(500).json({ success: false, message: 'Server error in authentication' });
  }
};



const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { GovernmentUser } = require('../models');

const signToken = (govUser) => {
  return jwt.sign(
    { govId: govUser.id, type: 'government' },
    process.env.JWT_SECRET || 'your-secret-key-change-this-in-production',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, department } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }
    const existing = await GovernmentUser.findOne({ where: { email } });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const gov = await GovernmentUser.create({ name, email, password: hashed, department });
    const token = signToken(gov);
    res.status(201).json({ success: true, token, gov: { id: gov.id, name: gov.name, email: gov.email, department: gov.department } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error during registration' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const gov = await GovernmentUser.findOne({ where: { email } });
    if (!gov) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const match = await bcrypt.compare(password, gov.password);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const token = signToken(gov);
    res.json({ success: true, token, gov: { id: gov.id, name: gov.name, email: gov.email, department: gov.department } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

exports.me = async (req, res) => {
  try {
    const gov = await GovernmentUser.findByPk(req.govUser.id, { attributes: { exclude: ['password'] } });
    res.json({ success: true, gov });
  } catch {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};



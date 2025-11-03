const express = require('express');
const router = express.Router();
const govAuth = require('../middleware/govAuth');
const { register, login, me } = require('../controllers/govAuthController');

router.post('/register', register);
router.post('/login', login);
router.get('/me', govAuth, me);

module.exports = router;



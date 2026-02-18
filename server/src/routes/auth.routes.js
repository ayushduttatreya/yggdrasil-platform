const express = require('express');
const router = express.Router();
const { register, login, googleCallback, getMe, devLogin } = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleCallback);
router.post('/dev', devLogin);
router.get('/me', authenticate, getMe);

module.exports = router;

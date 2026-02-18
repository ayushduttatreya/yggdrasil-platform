const express = require('express');
const router = express.Router({ mergeParams: true });
const { sendMessage, getMessages } = require('../controllers/message.controller');
const { authenticate } = require('../middleware/auth.middleware');
const rateLimit = require('../middleware/rateLimit.middleware');

router.use(authenticate);

// Rate limit: 50 messages per hour
router.post('/', rateLimit(50, 3600), sendMessage);
router.get('/', getMessages);

module.exports = router;

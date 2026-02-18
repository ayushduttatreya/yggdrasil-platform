const express = require('express');
const router = express.Router();
const { createFeedback } = require('../controllers/feedback.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.post('/', createFeedback);

module.exports = router;

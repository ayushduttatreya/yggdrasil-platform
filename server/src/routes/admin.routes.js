const express = require('express');
const router = express.Router();
const { getAdminStats } = require('../controllers/admin.controller');
const { authenticate } = require('../middleware/auth.middleware');

// Admin only middleware
const authorizeAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: true, message: 'Forbidden: Admins only' });
    }
    next();
};

router.use(authenticate);
router.use(authorizeAdmin);

router.get('/stats', getAdminStats);

module.exports = router;

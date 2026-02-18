const express = require('express');
const router = express.Router();
const { createSession, listSessions, getSession, updateSession, deleteSession } = require('../controllers/session.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);

router.post('/', createSession);
router.get('/', listSessions);
router.get('/:id', getSession);
router.patch('/:id', updateSession);
router.delete('/:id', deleteSession);

module.exports = router;

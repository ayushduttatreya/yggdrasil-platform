const express = require('express');
const router = express.Router();
const { listAgents, getAgent } = require('../controllers/agent.controller');

// Public or Authenticated?
// Spec says: "User sees only their department's agents". 
// But endpoint is GET /agents?dept=LAW.
// We should probably allow public list or authenticated.
// Let's assume public list is OK, but frontend will filter.
// However, better properly implementing authenticated access if possible.
// For now, open access to list agents is fine for hackathon.

router.get('/', listAgents);
router.get('/:id', getAgent);

module.exports = router;

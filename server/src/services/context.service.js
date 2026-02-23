const AGENT_CONTEXT_CONFIG = {
    default: { messageLimit: 10, summaryStyle: 'generic' },
    'ENG-A3': { messageLimit: 12, summaryStyle: 'failure_analysis' }
};

function getContextConfig(agentId) {
    return AGENT_CONTEXT_CONFIG[agentId] || AGENT_CONTEXT_CONFIG.default;
}

module.exports = { getContextConfig };

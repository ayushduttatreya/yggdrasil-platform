const pool = require('../db/pool');

const logAgentEvents = async (userId, agentId, sessionId, assistantResponse) => {
    try {
        if (agentId !== 'ENG-A3') return;

        // analysis_layer_advance
        const layerRegex = /Layer [1-5]/i;
        if (layerRegex.test(assistantResponse)) {
            await pool.query(
                `INSERT INTO usage_events (user_id, agent_id, session_id, event_type, tokens, latency_ms) VALUES ($1, $2, $3, $4, $5, $6)`,
                [userId, agentId, sessionId, 'analysis_layer_advance', 0, 0]
            );
        }

        // case_study_referenced
        const caseStudyRegex = /---\s*CASE:/i; // Or specific matches
        // Actually the prompt says "match against the case library list" or "CASE:".
        // A simple test for "CASE:" since that is the prescribed format.
        if (caseStudyRegex.test(assistantResponse)) {
            await pool.query(
                `INSERT INTO usage_events (user_id, agent_id, session_id, event_type, tokens, latency_ms) VALUES ($1, $2, $3, $4, $5, $6)`,
                [userId, agentId, sessionId, 'case_study_referenced', 0, 0]
            );
        }
    } catch (err) {
        console.error('Error logging agent usage events', err);
    }
};

module.exports = { logAgentEvents };

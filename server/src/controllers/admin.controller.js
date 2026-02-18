const pool = require('../db/pool');

const getAdminStats = async (req, res, next) => {
    try {
        const totalUsers = await pool.query('SELECT COUNT(*) FROM users');
        const activeSessions = await pool.query("SELECT COUNT(*) FROM sessions WHERE updated_at > NOW() - INTERVAL '1 day'");
        const messagesToday = await pool.query("SELECT COUNT(*) FROM messages WHERE created_at > CURRENT_DATE");

        // Top agents query
        const topAgents = await pool.query(`
      SELECT a.name, COUNT(s.id) as session_count 
      FROM agents a 
      JOIN sessions s ON a.id = s.agent_id 
      GROUP BY a.id, a.name 
      ORDER BY session_count DESC 
      LIMIT 5
    `);

        res.json({
            total_users: parseInt(totalUsers.rows[0].count),
            active_sessions: parseInt(activeSessions.rows[0].count),
            messages_today: parseInt(messagesToday.rows[0].count),
            top_agents: topAgents.rows
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { getAdminStats };

const pool = require('../db/pool');

const createSession = async (req, res, next) => {
    try {
        const { agent_id } = req.body;
        const user_id = req.user.id;

        const result = await pool.query(
            'INSERT INTO sessions (user_id, agent_id) VALUES ($1, $2) RETURNING *',
            [user_id, agent_id]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

const listSessions = async (req, res, next) => {
    try {
        const user_id = req.user.id;
        const { page = 1, limit = 20 } = req.query;
        const offset = (page - 1) * limit;

        const result = await pool.query(
            `SELECT s.*, a.name as agent_name, a.department as agent_dept 
       FROM sessions s 
       JOIN agents a ON s.agent_id = a.id 
       WHERE s.user_id = $1 AND s.is_active = TRUE 
       ORDER BY s.updated_at DESC 
       LIMIT $2 OFFSET $3`,
            [user_id, limit, offset]
        );

        res.json(result.rows);
    } catch (err) {
        next(err);
    }
};

const getSession = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;

        // Check ownership
        const sessionCheck = await pool.query('SELECT * FROM sessions WHERE id = $1 AND user_id = $2', [id, user_id]);
        if (sessionCheck.rows.length === 0) {
            return res.status(404).json({ error: true, message: 'Session not found' });
        }

        // Get messages
        const messages = await pool.query(
            'SELECT * FROM messages WHERE session_id = $1 ORDER BY created_at ASC',
            [id]
        );

        res.json({ session: sessionCheck.rows[0], messages: messages.rows });
    } catch (err) {
        next(err);
    }
};

const updateSession = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title } = req.body;
        const user_id = req.user.id;

        const result = await pool.query(
            'UPDATE sessions SET title = $1, updated_at = NOW() WHERE id = $2 AND user_id = $3 RETURNING *',
            [title, id, user_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: true, message: 'Session not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

const deleteSession = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;

        const result = await pool.query(
            'DELETE FROM sessions WHERE id = $1 AND user_id = $2 RETURNING id',
            [id, user_id]
        );

        if (result.rows.length === 0) return res.status(404).json({ error: true, message: 'Session not found' });
        res.status(204).send();
    } catch (err) {
        next(err);
    }
};

module.exports = { createSession, listSessions, getSession, updateSession, deleteSession };

const pool = require('../db/pool');

const createFeedback = async (req, res, next) => {
    try {
        const { session_id, agent_id, rating, comment } = req.body;
        const user_id = req.user.id;

        const result = await pool.query(
            'INSERT INTO feedback (session_id, user_id, agent_id, rating, comment) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [session_id, user_id, agent_id, rating, comment]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

module.exports = { createFeedback };

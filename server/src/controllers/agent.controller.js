const pool = require('../db/pool');

const listAgents = async (req, res, next) => {
    try {
        const { dept } = req.query;
        let query = 'SELECT * FROM agents WHERE is_active = TRUE';
        const params = [];

        if (dept) {
            query += ' AND department = $1';
            params.push(dept);
        }

        query += ' ORDER BY department, id'; // Order by department then ID

        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
};

const getAgent = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM agents WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: true, message: 'Agent not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

module.exports = { listAgents, getAgent };

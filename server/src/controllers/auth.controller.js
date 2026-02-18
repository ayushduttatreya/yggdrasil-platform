const pool = require('../db/pool');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');

const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_CALLBACK_URL
);

const generateToken = (user) => {
    return jwt.sign({ id: user.id, email: user.email, role: user.role, department: user.department }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

const register = async (req, res, next) => {
    const { email, name, department, role, google_id, avatar_url } = req.body;
    try {
        // Check if user exists
        const userCheck = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userCheck.rows.length > 0) {
            return res.status(400).json({ error: true, message: 'User already exists' });
        }

        const newUser = await pool.query(
            'INSERT INTO users (email, name, department, role, google_id, avatar_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [email, name, department, role || 'student', google_id, avatar_url]
        );

        const token = generateToken(newUser.rows[0]);
        res.status(201).json({ token, user: newUser.rows[0] });
    } catch (err) {
        next(err);
    }
};

const login = async (req, res, next) => {
    const { email } = req.body; // In a real app password would be checked here, but for this hackathon assume simple email login or Google
    try {
        const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length === 0) {
            return res.status(404).json({ error: true, message: 'User not found' });
        }

        // Update last login
        await pool.query('UPDATE users SET last_login = NOW() WHERE id = $1', [user.rows[0].id]);

        const token = generateToken(user.rows[0]);
        res.json({ token, user: user.rows[0] });
    } catch (err) {
        next(err);
    }
};

const googleCallback = async (req, res, next) => {
    const { token: googleToken, department } = req.body; // Expecting ID token from client
    try {
        const ticket = await client.verifyIdToken({
            idToken: googleToken,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        const { email, name, picture, sub: googleId } = payload;

        let user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

        if (user.rows.length === 0) {
            if (!department) {
                return res.status(400).json({ error: true, message: 'Department required for new user' });
            }
            const newUser = await pool.query(
                'INSERT INTO users (email, name, department, role, google_id, avatar_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
                [email, name, department, 'student', googleId, picture]
            );
            user = newUser;
        } else {
            // Update google_id if not present
            if (!user.rows[0].google_id) {
                await pool.query('UPDATE users SET google_id = $1, avatar_url = $2 WHERE id = $3', [googleId, picture, user.rows[0].id]);
            }
        }

        const jwtToken = generateToken(user.rows[0]);
        res.json({ token: jwtToken, user: user.rows[0] });

    } catch (err) {
        console.error('Google Auth Error', err);
        res.status(401).json({ error: true, message: 'Invalid Google Token' });
    }
};

const getMe = async (req, res) => {
    res.json({ user: req.user });
};

const devLogin = async (req, res, next) => {
    try {
        const email = 'dev@example.com';
        let user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

        if (user.rows.length === 0) {
            const newUser = await pool.query(
                "INSERT INTO users (email, name, department, role, google_id, avatar_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
                [email, 'Developer', 'ENG', 'admin', 'dev-id', 'https://api.dicebear.com/7.x/bottts/svg?seed=dev']
            );
            user = newUser;
        }

        const token = generateToken(user.rows[0]);
        res.json({ token, user: user.rows[0] });
    } catch (err) {
        next(err);
    }
};

module.exports = { register, login, googleCallback, getMe, devLogin };

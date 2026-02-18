const redisClient = require('../redis/client');

const rateLimit = (limit, windowSeconds, keyPrefix = 'rl') => {
    return async (req, res, next) => {
        try {
            if (!req.user) return next(); // Should be used after auth middleware

            const key = `${keyPrefix}:${req.user.id}`;
            const current = await redisClient.incr(key);

            if (current === 1) {
                await redisClient.expire(key, windowSeconds);
            }

            if (current > limit) {
                return res.status(429).json({
                    error: true,
                    message: 'Too many requests, please try again later.',
                    retryAfter: windowSeconds
                });
            }

            next();
        } catch (err) {
            console.error('Rate Limit Error:', err);
            next(); // Fail open if Redis errors
        }
    };
};

module.exports = rateLimit;

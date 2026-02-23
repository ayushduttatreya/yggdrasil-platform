const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const agentRoutes = require('./routes/agent.routes');
const sessionRoutes = require('./routes/session.routes');
const messageRoutes = require('./routes/message.routes'); // Handled within session routes?
const {connectRedis}=require('./redis/client')
// REST API Design says: POST /sessions/:id/messages
// So messageRoutes should be mounted under /sessions/:id/messages in session routes? 
// Or better: mount it in app.js as /sessions/:id/messages?
// Express router `mergeParams: true` allows accessing `:id` from parent router.

const feedbackRoutes = require('./routes/feedback.routes');
const adminRoutes = require('./routes/admin.routes');
const errorHandler = require('./middleware/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const apiRouter = express.Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/agents', agentRoutes);

// Sessions & Messages
// We need to mount messageRoutes under /sessions/:id/messages
// Option 1: Mount messageRoutes in app.js
const sessionRouter = require('./routes/session.routes');
// sessionRouter handles /sessions
// we need to inject message routes into session router or just mount them here.
// Let's do a nested router approach in app.js or session.routes.js
// Ideally session.routes.js should use messageRoutes.
// But I defined messageRoutes as a separate file.
// Let's re-compose.

apiRouter.use('/sessions', sessionRouter);
// We want /sessions/:id/messages
// I'll modify session.routes.js to use messageRoutes
// OR I can just mount it here:
apiRouter.use('/sessions/:id/messages', messageRoutes);
// Note: messageRoutes has `mergeParams: true` so it can access `:id`.

apiRouter.use('/feedback', feedbackRoutes);
apiRouter.use('/admin', adminRoutes);

app.use('/api/v1', apiRouter);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3001;

// Only start checking DB and server if not in test mode/seed mode
if (require.main === module) {
    (async () => {
        try {
            await connectRedis();
            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
        } catch (err) {
            console.error('Failed to start server:', err);
            process.exit(1);
        }
    })();
}

module.exports = app;

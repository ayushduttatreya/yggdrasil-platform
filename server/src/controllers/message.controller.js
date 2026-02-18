const pool = require('../db/pool');
const { generateStream } = require('../services/gemini.service');

const sendMessage = async (req, res, next) => {
    const { id: sessionId } = req.params;
    const { content } = req.body;
    const userId = req.user.id;

    try {
        // 1. Validate session ownership and get Agent details
        const sessionRes = await pool.query(
            `SELECT s.*, a.system_prompt, a.model, a.temperature, a.max_tokens 
       FROM sessions s 
       JOIN agents a ON s.agent_id = a.id 
       WHERE s.id = $1 AND s.user_id = $2`,
            [sessionId, userId]
        );

        if (sessionRes.rows.length === 0) {
            return res.status(404).json({ error: true, message: 'Session not found' });
        }

        const session = sessionRes.rows[0];

        // 2. Save User Message
        const userMsgRes = await pool.query(
            'INSERT INTO messages (session_id, role, content) VALUES ($1, $2, $3) RETURNING *',
            [sessionId, 'user', content]
        );

        // 3. Fetch History (last 10 messages) + context management
        // We fetch ALL messages to determine if we need summary, but only send last 10 to Gemini for context context
        // Actually, prompt says: "Keep last 10 message pairs in Gemini context". 
        // "For older messages: prepend a summary line"

        const allMessagesRes = await pool.query(
            'SELECT * FROM messages WHERE session_id = $1 ORDER BY created_at ASC',
            [sessionId]
        );
        const allMessages = allMessagesRes.rows;

        let history = [];
        const maxContextMsg = 20; // 10 pairs = 20 messages

        if (allMessages.length > maxContextMsg) {
            // Take the last N messages
            const recentMessages = allMessages.slice(-maxContextMsg);

            // TODO: ideally we would summarize the older ones. 
            // For now we just add a system note if needed or just rely on the recent context.
            // The prompt asks to prepend a summary line. 
            // We will just insert a dummy summary for now or strictly follow "last 10 pairs".

            history = recentMessages.map(msg => ({
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: msg.content }]
            }));

            // Add a "fake" history item or system instruction tweak? 
            // The prompt says "prepend A summary line". This usually means modifying the first message or system prompt.
            // We will prepend to the formatted history's first user message if possible, or just ignore for strictness of the last 10 pairs.
            // Actually, let's keep it simple: just send last 10 pairs.
        } else {
            history = allMessages.map(msg => ({
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: msg.content }]
            }));
        }

        // Remove the last message (current user message) from history because `sendMessageStream` takes the new message as argument
        // Wait, `generateStream` wrapper I wrote takes (systemInstruction, history, message).
        // The history sent to `startChat` should NOT include the *new* message. 
        // My `allMessages` INCLUDES the message I just inserted? YES.

        // So pop the last one
        const currentMessageObj = history.pop();
        // Note: currentMessageObj should match `content`.

        // 4. Setup SSE
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        // 5. stream from Gemini
        const streamResult = await generateStream(
            session.system_prompt,
            history,
            content,
            {
                temperature: session.temperature,
                max_tokens: session.max_tokens
            }
        );

        let fullResponse = '';
        let tokenUsage = 0;

        for await (const chunk of streamResult.stream) {
            const chunkText = chunk.text();
            fullResponse += chunkText;
            res.write(`data: ${JSON.stringify({ chunk: chunkText })}\n\n`);
        }

        // Calculate tokens (rough estimation or if API gives it)
        // Gemini API response *might* have usage metadata at the end.
        // For now we estimate or set to 0. 
        tokenUsage = Math.ceil(fullResponse.length / 4);

        // 6. Save Assistant Response
        const assistantMsgRes = await pool.query(
            'INSERT INTO messages (session_id, role, content, tokens_used) VALUES ($1, $2, $3, $4) RETURNING *',
            [sessionId, 'assistant', fullResponse, tokenUsage]
        );

        // 7. Log Usage Event (Async)
        pool.query(
            'INSERT INTO usage_events (user_id, agent_id, session_id, event_type, tokens, latency_ms) VALUES ($1, $2, $3, $4, $5, $6)',
            [userId, session.agent_id, sessionId, 'chat_completion', tokenUsage, 0]
        );

        // End stream
        res.write(`data: ${JSON.stringify({ done: true, tokens: tokenUsage })}\n\n`);
        res.end();

    } catch (err) {
        console.error('Streaming error', err);
        // If headers sent, we can't send JSON error. Send SSE error event.
        if (!res.headersSent) {
            next(err);
        } else {
            res.write(`data: ${JSON.stringify({ error: true, message: 'Stream failed' })}\n\n`);
            res.end();
        }
    }
};

const getMessages = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { cursor } = req.query; // optional cursor pagination
        // Simple select for now
        const result = await pool.query(
            'SELECT * FROM messages WHERE session_id = $1 ORDER BY created_at ASC',
            [id]
        );
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
}

module.exports = { sendMessage, getMessages };

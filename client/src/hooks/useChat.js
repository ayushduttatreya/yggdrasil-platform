import { useState, useRef, useCallback } from 'react';
import useStore from '../store/useStore';

export const useChat = (sessionId) => {
    const [messages, setMessages] = useState([]);
    const [isStreaming, setIsStreaming] = useState(false);
    const [error, setError] = useState(null);
    const abortControllerRef = useRef(null);
    const token = localStorage.getItem('token');
    const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1';

    const sendMessage = useCallback(async (content) => {
        if (!content.trim() || !sessionId) return;

        // Optimistic Update
        const userMsg = { role: 'user', content, id: Date.now() }; // Temp ID
        setMessages(prev => [...prev, userMsg]);
        setIsStreaming(true);
        setError(null);

        abortControllerRef.current = new AbortController();

        try {
            const response = await fetch(`${baseURL}/sessions/${sessionId}/messages`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ content }),
                signal: abortControllerRef.current.signal
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let assistantMsg = { role: 'assistant', content: '', id: Date.now() + 1 };

            setMessages(prev => [...prev, assistantMsg]);

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                // Parse SSE format
                // data: {"chunk": "..."}

                const lines = chunk.split('\n\n');
                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const jsonStr = line.slice(6);
                        try {
                            const data = JSON.parse(jsonStr);
                            if (data.chunk) {
                                assistantMsg.content += data.chunk;
                                setMessages(prev => {
                                    const newMsgs = [...prev];
                                    newMsgs[newMsgs.length - 1] = { ...assistantMsg };
                                    return newMsgs;
                                });
                            } else if (data.done) {
                                // Handled by loop break usually, but good to know
                            } else if (data.error) {
                                setError(data.message);
                            }
                        } catch (e) {
                            console.error('Error parsing SSE', e);
                        }
                    }
                }
            }

        } catch (err) {
            if (err.name !== 'AbortError') {
                setError(err.message);
                console.error('Stream error', err);
            }
        } finally {
            setIsStreaming(false);
            abortControllerRef.current = null;
        }
    }, [sessionId, token, baseURL]);

    return { messages, setMessages, sendMessage, isStreaming, error };
};

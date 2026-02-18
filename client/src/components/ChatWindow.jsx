import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Send, ArrowLeft, MoreVertical } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import api from '../services/api';

const ChatWindow = ({ agent }) => {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get('session');
    const { messages, sendMessage, isStreaming, error, setMessages } = useChat(sessionId);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        // Initial fetch of messages if session exists
        if (sessionId) {
            api.get(`/sessions/${sessionId}`).then(res => {
                setMessages(res.data.messages);
            });
        }
    }, [sessionId, setMessages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isStreaming]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim() || isStreaming) return;
        sendMessage(input);
        setInput('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    if (!sessionId) return <div className="flex-1 flex items-center justify-center text-gray-500">Select or start a session</div>;

    return (
        <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
            {/* Header */}
            <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-background/80 backdrop-blur z-10 sticky top-0">
                <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${agent?.is_active ? 'bg-green-500' : 'bg-gray-500'}`} />
                    <div>
                        <h2 className="font-display font-bold text-gray-100">{agent?.name}</h2>
                        <span className="text-xs text-primary font-mono">{agent?.id}</span>
                    </div>
                </div>
                <button className="p-2 hover:bg-white/5 rounded-full text-gray-400">
                    <MoreVertical size={20} />
                </button>
            </header>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                {messages.map((msg, idx) => (
                    <MessageBubble key={idx} message={msg} />
                ))}
                {isStreaming && <TypingIndicator />}
                {error && (
                    <div className="p-4 rounded bg-red-500/10 border border-red-500/20 text-red-500 text-sm mb-4">
                        Error: {error}
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-background">
                <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={`Message ${agent?.name}...`}
                        className="w-full bg-card border border-white/10 rounded-xl pl-4 pr-12 py-3 text-gray-100 focus:outline-none focus:border-primary/50 resize-none min-h-[50px] max-h-[200px]"
                        rows="1"
                        disabled={isStreaming}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isStreaming}
                        className="absolute right-3 bottom-3 p-2 bg-primary text-background rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-light transition-colors"
                    >
                        <Send size={18} />
                    </button>
                </form>
                <div className="text-center mt-2">
                    <span className="text-xs text-gray-600">AI can make mistakes. Verify important information.</span>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;

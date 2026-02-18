import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Menu, MoreVertical, X } from 'lucide-react';
import useStore from '../store/useStore';
import api from '../services/api';
import { useChat } from '../hooks/useChat';
import SessionSidebar from '../components/SessionSidebar';
import StreamingText from '../components/StreamingText';
import FeedbackModal from '../components/FeedbackModal';

const Chat = () => {
    const { agentId } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const sessionId = searchParams.get('session');
    const navigate = useNavigate();
    const { user } = useStore();

    const [agent, setAgent] = useState(null);
    const [sessions, setSessions] = useState([]);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [input, setInput] = useState('');
    const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

    // Chat Hook
    const { messages, sendMessage, isStreaming, error } = useChat(sessionId);
    const messagesEndRef = useRef(null);
    const textareaRef = useRef(null);

    // Fetch Agent & Sessions
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Agent
                const agRes = await api.get(`/agents/${agentId}`);
                setAgent(agRes.data);

                // Sessions
                const sessRes = await api.get('/sessions');
                setSessions(sessRes.data);

                // Create session if needed
                if (!sessionId) {
                    const newSess = await api.post('/sessions', { agent_id: agentId });
                    setSearchParams({ session: newSess.data.id });
                    setSessions(prev => [newSess.data, ...prev]);
                }
            } catch (err) {
                console.error(err);
            }
        };
        if (user && agentId) fetchData();
    }, [agentId, sessionId, user, setSearchParams]);

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isStreaming]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [input]);

    const handleSend = async () => {
        if (!input.trim() || isStreaming) return;

        const content = input;
        setInput('');

        // Reset height
        if (textareaRef.current) textareaRef.current.style.height = 'auto';

        await sendMessage(content);
    };

    const handleNewSession = async () => {
        try {
            const newSess = await api.post('/sessions', { agent_id: agentId });
            setSearchParams({ session: newSess.data.id });
            setSessions(prev => [newSess.data, ...prev]);
            // On mobile, close sidebar
            setSidebarOpen(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleFeedbackSubmit = async (feedback) => {
        try {
            await api.post('/feedback', {
                session_id: sessionId,
                rating: feedback.rating,
                comment: feedback.comment
            });
            setIsFeedbackOpen(false);
            navigate(`/department/${agent.department}`);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="h-screen bg-bg-base text-white flex overflow-hidden">
            {/* Sidebar (Desktop) */}
            <div className={`hidden md:block h-full`}>
                <SessionSidebar
                    sessions={sessions}
                    onNewSession={handleNewSession}
                    onDeleteSession={(id) => {
                        // Implement delete logic here or pass handler
                        console.log("Delete session", id);
                    }}
                />
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSidebarOpen(false)}
                            className="fixed inset-0 bg-black/50 z-40 md:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 left-0 w-[260px] z-50 md:hidden bg-bg-void"
                        >
                            <SessionSidebar
                                sessions={sessions}
                                onNewSession={handleNewSession}
                                onDeleteSession={() => { }}
                            />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-full relative min-w-0">

                {/* Top Bar */}
                <header className="h-[48px] border-b border-border-subtle bg-bg-void flex items-center justify-between px-6 shrink-0 z-20">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="md:hidden text-white/40"
                        >
                            <Menu size={20} />
                        </button>

                        <div className="flex items-center gap-3">
                            <span
                                onClick={() => navigate(`/department/${agent?.department}`)}
                                className="hidden md:block cursor-pointer font-body text-xs text-white/40 hover:text-white transition-colors"
                            >
                                ← {agent?.department}
                            </span>

                            {agent && (
                                <div className="flex items-center gap-3">
                                    <span className={`font-mono text-[11px] text-dept-${agent.department.toLowerCase()} opacity-60`}>
                                        {agent.id}
                                    </span>
                                    <span className="font-body font-medium text-sm text-white">
                                        {agent.name}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#3d9970]" />
                            <span className="font-body text-[11px] text-white/30 tracking-wide">
                                ACTIVE
                            </span>
                        </div>
                        <div className="w-[1px] h-3 bg-white/10" />
                        <button
                            onClick={() => setIsFeedbackOpen(true)}
                            className="font-body text-xs text-white/40 hover:text-white transition-colors"
                        >
                            End Session
                        </button>
                    </div>
                </header>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto px-4 md:px-0 scroll-smooth">
                    <div className="max-w-3xl mx-auto py-10">

                        {/* Empty State */}
                        {messages.length === 0 && agent && (
                            <div className="h-[60vh] flex flex-col items-center justify-center text-center px-6">
                                <span className={`font-mono text-xs text-dept-${agent.department.toLowerCase()} mb-4`}>
                                    {agent.id}
                                </span>
                                <h2 className="font-display font-light italic text-4xl text-white/90 mb-4">
                                    {agent.name}
                                </h2>
                                <p className="font-body text-sm text-white/40 max-w-md mb-8">
                                    {agent.description}
                                </p>
                                <div className="flex flex-wrap justify-center gap-3">
                                    {["Tell me about your field.", "What are the core principles?", "Explain a complex concept."].map((starter, i) => (
                                        <button
                                            key={i}
                                            onClick={() => {
                                                setInput(starter);
                                                // Ideally send immediately, but setting input is safer for now
                                            }}
                                            className="px-4 py-2 border border-border-default rounded text-sm text-white/50 hover:text-white hover:border-gold-dim transition-colors"
                                        >
                                            {starter}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Message List */}
                        <div className="space-y-8 px-4 md:px-12 pb-4">
                            {messages.map((msg, index) => {
                                const isUser = msg.role === 'user';
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                                    >
                                        {isUser ? (
                                            <div className="max-w-[85%] md:max-w-[560px]">
                                                <div className="bg-bg-elevated border border-border-default rounded-t-lg rounded-bl-lg p-4 text-white/90 font-body text-[15px] leading-relaxed relative">
                                                    {msg.content}
                                                </div>
                                                <div className="text-right mt-1">
                                                    <span className="font-body text-[10px] text-white/20">
                                                        You
                                                    </span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="max-w-[90%] md:max-w-[680px]">
                                                <div className="mb-2">
                                                    <span className={`font-mono text-[10px] text-dept-${agent?.department.toLowerCase()} opacity-50`}>
                                                        {agent?.id}
                                                    </span>
                                                </div>
                                                <StreamingText
                                                    content={msg.content}
                                                    isComplete={!isStreaming || index < messages.length - 1}
                                                />
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}

                            {/* Loading Indicator */}
                            {/* (Handled by StreamingText cursor mostly, but can add typing dots if waiting for first byte) */}
                            <div ref={messagesEndRef} />
                        </div>
                    </div>
                </div>

                {/* Input Area */}
                <div className="bg-bg-void border-t border-border-subtle p-6 md:px-12 w-full shrink-0 z-30">
                    <div className="max-w-3xl mx-auto">
                        <div
                            className="bg-bg-surface border border-border-default rounded-lg p-3 flex gap-3 focus-within:border-border-strong transition-colors relative"
                        >
                            <textarea
                                ref={textareaRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                placeholder="Ask anything..."
                                rows={1}
                                className="flex-1 bg-transparent border-none outline-none text-white/90 font-body text-[15px] leading-relaxed placeholder:text-white/20 resize-none max-h-[160px] py-1"
                            />

                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isStreaming}
                                className="w-9 h-9 flex items-center justify-center bg-gold-base rounded hover:bg-gold-bright disabled:bg-bg-hover disabled:text-white/20 text-bg-void transition-colors shrink-0 self-end mb-0.5"
                            >
                                <ArrowUp size={16} />
                            </button>
                        </div>

                        <div className="flex justify-between mt-3 px-1">
                            <span className="font-body text-[11px] text-white/20">
                                48 messages remaining today
                            </span>
                            <span className="font-body text-[11px] text-white/20 hidden md:inline-block">
                                ⏎ to send &nbsp;·&nbsp; ⇧⏎ new line
                            </span>
                        </div>
                    </div>
                </div>

                {/* Feedback Modal */}
                <FeedbackModal
                    isOpen={isFeedbackOpen}
                    onClose={() => setIsFeedbackOpen(false)}
                    onSubmit={handleFeedbackSubmit}
                />
            </div>
        </div>
    );
};

export default Chat;

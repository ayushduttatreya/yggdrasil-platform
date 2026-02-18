import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const MessageBubble = ({ message }) => {
    const isUser = message.role === 'user';

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-4 mb-6 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
        >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isUser ? 'bg-primary text-background' : 'bg-card border border-white/10 text-primary'}`}>
                {isUser ? <User size={20} /> : <Bot size={20} />}
            </div>

            <div className={`flex flex-col max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
                <div className={`px-5 py-3 rounded-2xl ${isUser ? 'bg-primary text-background rounded-tr-none' : 'bg-card border border-white/10 text-gray-200 rounded-tl-none'}`}>
                    <div className="prose prose-invert prose-sm max-w-none">
                        {/* Simple text rendering for now, could upgrade to ReactMarkdown if needed */}
                        <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                </div>
                <span className="text-xs text-gray-500 mt-1">
                    {new Date(message.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
            </div>
        </motion.div>
    );
};

export default MessageBubble;

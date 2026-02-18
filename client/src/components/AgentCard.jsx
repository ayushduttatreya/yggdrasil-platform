import { motion } from 'framer-motion';
import { Bot, Play } from 'lucide-react';

const AgentCard = ({ agent, onClick }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className={`bg-card border border-white/10 hover:border-primary/50 rounded-lg p-6 flex flex-col justify-between h-full transition-colors`}
        >
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-2xl">
                        {agent.icon_emoji || '🤖'}
                    </div>
                    <div>
                        <h4 className="font-bold text-lg text-gray-100">{agent.name}</h4>
                        <span className="text-xs text-gray-400 font-mono">{agent.id}</span>
                    </div>
                </div>
            </div>

            <p className="text-gray-400 text-sm mt-4 line-clamp-3">
                {agent.description}
            </p>

            <button
                onClick={onClick}
                className="mt-6 w-full flex items-center justify-center gap-2 py-2 rounded bg-white/5 hover:bg-primary hover:text-background transition-all font-semibold text-sm group"
            >
                <Play size={16} className="group-hover:fill-current" />
                Begin Session
            </button>
        </motion.div>
    );
};

export default AgentCard;

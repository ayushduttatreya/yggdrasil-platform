import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const AgentRow = ({ agent, onClick }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ backgroundColor: 'var(--bg-surface)' }}
            className="group border-b border-border-subtle cursor-pointer overflow-hidden relative"
            onClick={onClick}
        >
            <div className="flex items-center h-[72px] px-4 w-full">
                {/* Col 1: ID */}
                <div className={`w-20 font-mono text-xs opacity-70 group-hover:opacity-100 transition-opacity text-dept-${agent.department.toLowerCase()}`}>
                    {agent.id}
                </div>

                {/* Col 2: Name */}
                <div className="flex-1 font-body font-medium text-base text-white">
                    {agent.name}
                </div>

                {/* Col 3: Desc (Desktop only) */}
                <div className="hidden md:block w-72 font-body text-sm text-white/40 truncate group-hover:text-white/60 transition-colors">
                    {agent.description}
                </div>

                {/* Col 4: Action */}
                <div className="w-32 text-right">
                    <span className="text-white/30 text-sm font-medium flex items-center justify-end gap-2 group-hover:text-gold-shine transition-colors">
                        Begin <ChevronRight size={14} />
                    </span>
                </div>

                {/* Active Border */}
                <div className={`absolute left-0 top-0 bottom-0 w-[2px] bg-dept-${agent.department.toLowerCase()} opacity-0 group-hover:opacity-100 transition-opacity`} />
            </div>
        </motion.div>
    );
};

export default AgentRow;

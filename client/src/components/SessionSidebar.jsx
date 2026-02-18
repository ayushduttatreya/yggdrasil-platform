import { NavLink } from 'react-router-dom';
import { Plus, Trash2, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SessionSidebar = ({ sessions, onNewSession, onDeleteSession }) => {
    return (
        <aside className="w-[260px] h-full bg-bg-void border-r border-border-subtle flex flex-col shrink-0">
            {/* Header */}
            <div className="p-5 border-b border-border-subtle">
                <button
                    onClick={onNewSession}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 
                     border border-border-default rounded-sm hover:border-gold-dim 
                     bg-transparent hover:bg-bg-hover transition-all group"
                >
                    <Plus size={14} className="text-white/40 group-hover:text-gold-base transition-colors" />
                    <span className="font-body text-xs font-medium text-white/60 group-hover:text-white transition-colors">
                        NEW SESSION
                    </span>
                </button>
            </div>

            {/* Session List */}
            <div className="flex-1 overflow-y-auto py-4">
                <div className="px-5 mb-3">
                    <h3 className="font-body text-[10px] font-bold tracking-widest text-white/20">
                        YOUR SESSIONS
                    </h3>
                </div>

                <div className="space-y-0.5">
                    {sessions.length === 0 ? (
                        <div className="px-5 py-4 text-center">
                            <p className="font-body text-xs text-white/20">
                                No sessions yet.<br />Begin one above.
                            </p>
                        </div>
                    ) : (
                        <AnimatePresence initial={false}>
                            {sessions.map((session) => (
                                <NavLink
                                    key={session.id}
                                    to={`/chat/${session.agent_id}?session=${session.id}`}
                                    className={({ isActive }) => `
                    group relative block px-5 py-3 transition-colors
                    ${isActive ? 'bg-bg-surface' : 'hover:bg-bg-hover'}
                    `}
                                >
                                    {({ isActive }) => (
                                        <>
                                            {/* Active Border */}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeSessionBorder"
                                                    className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold-base"
                                                />
                                            )}

                                            <div className="flex items-center justify-between group/item">
                                                <div className="min-w-0 pr-2">
                                                    <h4 className={`font-body text-sm truncate transition-colors ${isActive ? 'text-white' : 'text-white/50 group-hover:text-white/80'}`}>
                                                        {session.title || 'Untitled Session'}
                                                    </h4>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className={`text-[10px] font-mono ${isActive ? 'text-gold-dim' : 'text-white/20'}`}>
                                                            {new Date(session.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Delete Action - Visible on Hover */}
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        onDeleteSession(session.id);
                                                    }}
                                                    className="opacity-0 group-hover/item:opacity-100 p-1.5 hover:bg-white/5 rounded text-white/20 hover:text-red-400 transition-all"
                                                >
                                                    <Trash2 size={12} />
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </AnimatePresence>
                    )}
                </div>
            </div>

            {/* Footer / User Profile could go here */}
        </aside>
    );
};

export default SessionSidebar;

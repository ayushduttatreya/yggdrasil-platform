import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import NavBar from '../components/NavBar';
import SessionSidebar from '../components/SessionSidebar';
import AgentRow from '../components/AgentRow';
import { Loader, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const DeptHub = () => {
    const { deptId } = useParams();
    const navigate = useNavigate();
    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    // Mock sessions for sidebar
    const [sessions, setSessions] = useState([]);

    const deptNames = {
        ENG: 'School of Engineering & Tech',
        ECO: 'School of Economics',
        MGT: 'School of Management',
        COM: 'School of Commerce',
        LAW: 'School of Law',
        COMM: 'School of Communication',
        SCI: 'School of Applied Sciences',
    };

    const deptColors = {
        ENG: 'text-dept-eng',
        ECO: 'text-dept-eco',
        MGT: 'text-dept-mgt',
        COM: 'text-dept-com',
        LAW: 'text-dept-law',
        COMM: 'text-dept-comm',
        SCI: 'text-dept-sci',
    };

    useEffect(() => {
        const fetchAgents = async () => {
            try {
                // Fetch agents - in a real app, this would be filtered by dept on backend
                const { data } = await api.get(`/agents?dept=${deptId}`);
                setAgents(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAgents();
    }, [deptId]);

    return (
        <div className="h-screen bg-bg-base text-white flex overflow-hidden">
            {/* Left Sidebar */}
            <SessionSidebar
                sessions={sessions}
                onNewSession={() => { }}
                onDeleteSession={() => { }}
            />

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 bg-bg-base relative">
                <NavBar className="left-[260px]" />

                <div className="flex-1 overflow-y-auto pt-24 pb-12 px-8 lg:px-16">
                    <div className="max-w-5xl mx-auto">
                        {/* Header */}
                        <div className="mb-12">
                            <button
                                onClick={() => navigate('/select')}
                                className="flex items-center gap-2 text-xs font-body text-white/50 hover:text-white transition-colors mb-6 group"
                            >
                                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                                ALL SCHOOLS
                            </button>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <span className={`font-mono text-xs ${deptColors[deptId] || 'text-white'} mb-2 block`}>
                                    SCHOOL OF {deptId}
                                </span>
                                <h1 className="font-display font-light text-4xl md:text-5xl text-white mb-4 drop-shadow-lg">
                                    {deptNames[deptId] || deptId}
                                </h1>
                                <p className="font-body text-sm text-white/60 max-w-2xl">
                                    Specialized autonomous agents trained on the {deptNames[deptId] || deptId} curriculum.
                                </p>
                                <div className="h-[1px] w-full bg-border-subtle mt-8" />
                            </motion.div>
                        </div>

                        {/* Agent List */}
                        {loading ? (
                            <div className="flex justify-center py-20">
                                <Loader className="animate-spin text-gold-mid w-6 h-6" />
                            </div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="flex flex-col"
                            >
                                {agents.length > 0 ? (
                                    agents.map((agent) => (
                                        <AgentRow
                                            key={agent.id}
                                            agent={agent}
                                            onClick={() => navigate(`/chat/${agent.id}`)}
                                        />
                                    ))
                                ) : (
                                    <div className="text-white/40 font-body text-sm py-8 italic">
                                        No agents active in this sector currently.
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DeptHub;

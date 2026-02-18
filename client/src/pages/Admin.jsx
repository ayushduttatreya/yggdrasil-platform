import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import api from '../services/api';
import NavBar from '../components/NavBar';
import StarField from '../components/StarField';

const Admin = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/admin/stats');
                setStats(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="min-h-screen bg-background text-gray-100 flex items-center justify-center">Loading...</div>;

    // Mock data for charts if API doesn't provide historical data (current API only provides totals and top agents)
    // We will visualize Top Agents
    const topAgentsData = stats?.top_agents?.map(agent => ({
        name: agent.name.split(' ').slice(0, 2).join(' '), // Shorten name
        sessions: parseInt(agent.session_count)
    })) || [];

    return (
        <div className="min-h-screen bg-background text-gray-100 flex flex-col">
            <StarField />
            <NavBar />

            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 w-full">
                <h1 className="text-3xl font-display font-bold text-primary mb-8">Admin Dashboard</h1>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-card border border-white/10 rounded-xl p-6">
                        <h3 className="text-gray-400 text-sm uppercase tracking-wider">Total Users</h3>
                        <div className="text-4xl font-bold mt-2">{stats.total_users}</div>
                    </div>
                    <div className="bg-card border border-white/10 rounded-xl p-6">
                        <h3 className="text-gray-400 text-sm uppercase tracking-wider">Active Sessions</h3>
                        <div className="text-4xl font-bold mt-2">{stats.active_sessions}</div>
                    </div>
                    <div className="bg-card border border-white/10 rounded-xl p-6">
                        <h3 className="text-gray-400 text-sm uppercase tracking-wider">Messages Today</h3>
                        <div className="text-4xl font-bold mt-2">{stats.messages_today}</div>
                    </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-card border border-white/10 rounded-xl p-6 h-[400px]">
                        <h3 className="text-xl font-bold mb-6">Top Agents by Sessions</h3>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topAgentsData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="name" stroke="#888" />
                                <YAxis stroke="#888" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a120a', borderColor: '#333' }}
                                    itemStyle={{ color: '#c9a84c' }}
                                />
                                <Bar dataKey="sessions" fill="#c9a84c" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="bg-card border border-white/10 rounded-xl p-6 h-[400px]">
                        <h3 className="text-xl font-bold mb-6">Activity Trend (Mock)</h3>
                        {/* Using mock data because API doesn't return time series yet */}
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={[
                                { name: 'Mon', value: 400 },
                                { name: 'Tue', value: 300 },
                                { name: 'Wed', value: 600 },
                                { name: 'Thu', value: 800 },
                                { name: 'Fri', value: 500 },
                                { name: 'Sat', value: 900 },
                                { name: 'Sun', value: 700 },
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="name" stroke="#888" />
                                <YAxis stroke="#888" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a120a', borderColor: '#333' }}
                                    itemStyle={{ color: '#c9a84c' }}
                                />
                                <Line type="monotone" dataKey="value" stroke="#c9a84c" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Admin;

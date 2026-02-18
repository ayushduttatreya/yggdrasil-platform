import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { motion } from 'framer-motion';

const departments = [
    { id: 'MGT', name: 'MANAGEMENT', fullName: 'School of Management', count: 6, color: 'text-dept-mgt', border: 'border-dept-mgt' },
    { id: 'COMM', name: 'COMMUNICATION', fullName: 'School of Communication', count: 5, color: 'text-dept-comm', border: 'border-dept-comm' },
    { id: 'ECO', name: 'ECONOMICS', fullName: 'School of Economics', count: 4, color: 'text-dept-eco', border: 'border-dept-eco' },
    { id: 'COM', name: 'COMMERCE', fullName: 'School of Commerce', count: 5, color: 'text-dept-com', border: 'border-dept-com' },
    { id: 'LAW', name: 'LAW', fullName: 'School of Law', count: 7, color: 'text-dept-law', border: 'border-dept-law' },
    { id: 'SCI', name: 'APPLIED SCIENCES', fullName: 'School of Applied Sciences', count: 6, color: 'text-dept-sci', border: 'border-dept-sci' },
    { id: 'ENG', name: 'ENGINEERING', fullName: 'School of Engineering & Tech', count: 8, color: 'text-dept-eng', border: 'border-dept-eng' },
];

const SelectDept = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-bg-base text-white flex flex-col">
            <NavBar />

            <main className="flex-1 max-w-7xl mx-auto px-6 py-24 w-full flex flex-col justify-center">
                <div className="mb-16 text-center md:text-left">
                    <span className="font-body font-medium text-xs tracking-[0.25em] text-gold-mid uppercase block mb-4">
                        Select Your School
                    </span>
                    <h1 className="font-display font-light text-5xl md:text-6xl text-white drop-shadow-lg">
                        Choose your realm
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {departments.map((dept, index) => (
                        <motion.div
                            key={dept.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => navigate(`/department/${dept.id}`)}
                            className="group relative aspect-[3/4] bg-bg-surface border border-border-default rounded-md overflow-hidden cursor-pointer hover:border-border-strong hover:shadow-lg transition-all duration-400"
                            whileHover={{ y: -4 }}
                        >
                            {/* Texture Zone (Top 70%) */}
                            <div className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Large Index Number */}
                            <div className="absolute top-4 right-6 font-display font-light text-8xl text-white/5 group-hover:text-white/10 transition-colors duration-500 select-none">
                                0{index + 1}
                            </div>

                            {/* Content Zone (Bottom) */}
                            <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end h-full">
                                <div className="mt-auto">
                                    <div className={`w-8 h-[2px] mb-6 transition-all duration-300 ${dept.color.replace('text-', 'bg-')} group-hover:w-16`} />

                                    <h3 className="font-body font-semibold text-lg text-white mb-2 group-hover:text-gold-shine transition-colors leading-tight">
                                        {dept.fullName}
                                    </h3>
                                    <p className="font-body text-xs text-white/60 mb-4 tracking-wide group-hover:text-white/80 transition-colors font-medium">
                                        {dept.count} AGENTS AVAILABLE
                                    </p>

                                    {/* Hover Reveal List */}
                                    <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-500 ease-out opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                                        <div className="pt-4 border-t border-border-subtle space-y-2">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="font-body text-xs text-white/70 flex items-center gap-2">
                                                    <span className={`w-1 h-1 rounded-full ${dept.color.replace('text-', 'bg-')}`} />
                                                    Agent {dept.id}-0{i}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {/* Placeholder for visual balance if needed, or 8th card "Coming Soon" */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="group relative aspect-[3/4] bg-bg-void border border-border-default border-dashed rounded-md overflow-hidden flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity"
                    >
                        <div className="text-center">
                            <span className="font-display italic text-2xl text-white/20">Coming Soon</span>
                        </div>
                    </motion.div>

                </div>
            </main>
        </div>
    );
};

export default SelectDept;

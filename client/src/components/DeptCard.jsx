import { motion } from 'framer-motion';
import { BookOpen, Cpu, Scale, TrendingUp, Users, Mic } from 'lucide-react';

const icons = {
    ENG: Cpu,
    ECO: TrendingUp,
    MGT: Users,
    COM: TrendingUp, // Commerce also trending up?
    LAW: Scale,
    COMM: Mic
};

const colors = {
    ENG: 'border-dept-eng shadow-dept-eng/20',
    ECO: 'border-dept-eco shadow-dept-eco/20',
    MGT: 'border-dept-mgt shadow-dept-mgt/20',
    COM: 'border-dept-com shadow-dept-com/20',
    LAW: 'border-dept-law shadow-dept-law/20',
    COMM: 'border-dept-comm shadow-dept-comm/20',
};

const textColors = {
    ENG: 'text-dept-eng',
    ECO: 'text-dept-eco',
    MGT: 'text-dept-mgt',
    COM: 'text-dept-com',
    LAW: 'text-dept-law',
    COMM: 'text-dept-comm',
};

const DeptCard = ({ dept, name, count, onClick }) => {
    const Icon = icons[dept] || BookOpen;

    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={onClick}
            className={`relative cursor-pointer bg-card border ${colors[dept]} rounded-xl p-6 h-64 flex flex-col items-center justify-center gap-4 shadow-lg transition-all hover:shadow-xl group`}
        >
            <div className={`p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors`}>
                <Icon size={48} className={textColors[dept]} />
            </div>

            <div className="text-center">
                <h3 className="text-2xl font-display font-bold text-gray-100">{name}</h3>
                <p className="text-gray-400 mt-2">{count} Specialized Agents</p>
            </div>

            <div className={`absolute inset-0 rounded-xl bg-gradient-to-t from-${textColors[dept]}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
        </motion.div>
    );
};

export default DeptCard;

import { motion } from 'framer-motion';

const TypingIndicator = () => {
    return (
        <div className="flex items-center gap-1 p-4 bg-card border border-white/10 rounded-2xl rounded-tl-none w-fit mb-6">
            <motion.div
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
            />
            <motion.div
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
            />
        </div>
    );
};

export default TypingIndicator;

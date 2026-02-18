import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ConstellationCanvas from '../components/ConstellationCanvas';
import NavBar from '../components/NavBar';

const Landing = () => {
    return (
        <div className="relative w-screen h-screen overflow-hidden bg-bg-void text-white">
            <NavBar />
            <ConstellationCanvas />

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

                {/* 1. Label - Delay 600ms - REMOVED BGU HACKATHON */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
                    className="mb-8"
                >
                    <span className="font-body font-medium text-xs tracking-[0.2em] text-gold-mid uppercase">
                        Birla Global University
                    </span>
                    <div className="w-[40px] h-[1px] bg-gold-mid mx-auto mt-4" />
                </motion.div>

                {/* 2. Main Title - Delay 800ms */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                    className="font-display font-light text-hero leading-[0.95] text-white mb-6 tracking-tight drop-shadow-2xl"
                >
                    YGGDRASIL
                </motion.h1>

                {/* 3. Subtitle - Delay 1000ms - Bumped opacity */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.0, duration: 1 }}
                    className="font-display font-light italic text-xl text-white/60 mb-12"
                >
                    The Digital Twin of Academic Knowledge
                </motion.p>

                {/* 4. Stats Row - Delay 1200ms - Updated counts and opacity */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="flex justify-center gap-6 mb-16"
                >
                    {["7 Schools", "42 Agents", "3,500+ Students"].map((stat, i) => (
                        <div key={i} className="flex items-center gap-6">
                            <span className="font-body text-sm tracking-[0.15em] text-white/50">
                                {stat.toUpperCase()}
                            </span>
                            {i < 2 && <span className="text-white/20 text-xs">|</span>}
                        </div>
                    ))}
                </motion.div>

                {/* 5. Primary CTA - Delay 1600ms */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6, duration: 0.8 }}
                >
                    <Link
                        to="/select"
                        className="group relative inline-flex items-center px-10 py-4 overflow-hidden border border-border-strong rounded-sm hover:border-gold-base transition-colors duration-300"
                    >
                        <span className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="relative font-body font-medium text-sm tracking-[0.1em] text-white group-hover:text-gold-shine transition-colors duration-300">
                            ENTER YOUR REALM
                        </span>
                        <span className="relative ml-2 text-white/60 group-hover:text-gold-shine transition-colors duration-300 transform group-hover:translate-x-1">→</span>
                    </Link>
                </motion.div>

            </div>
        </div>
    );
};

export default Landing;

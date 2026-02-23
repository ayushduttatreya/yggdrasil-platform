import { useState,useEffect} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useStore from '../store/useStore';
import ConstellationCanvas from '../components/ConstellationCanvas';
import { motion, AnimatePresence } from 'framer-motion';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        email: '',
        name: '',
        department: 'ENG'
    });
    const { login, register, devLogin, error, isAuthenticated } = useStore();
    const navigate = useNavigate();
    const location = useLocation();

    // Redirect if already authenticated (e.g. by bypass)
    useEffect(() => {
        if (isAuthenticated) {
            const from = location.state?.from?.pathname || '/select';
            navigate(from, { replace: true });
        }
    }, [isAuthenticated, navigate, location]);

    const handleDevLogin = async () => {
        try {
            await devLogin();
            const from = location.state?.from?.pathname || '/select';
            navigate(from, { replace: true });
        } catch (err) {
            console.error('Dev Login Error:', err);
            alert('Dev Login Failed: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await login(formData.email);
            } else {
                await register(formData);
            }

            const from = location.state?.from?.pathname || '/select';
            navigate(from, { replace: true });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="flex w-screen h-screen overflow-hidden bg-bg-base text-white">
            {/* Left Panel - Visual (55%) */}
            <div className="hidden lg:block w-[55%] relative overflow-hidden bg-bg-void border-r border-border-subtle">
                <ConstellationCanvas />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <h1 className="font-display font-light text-6xl tracking-tight text-white/10 mix-blend-overlay">
                        YGGDRASIL
                    </h1>
                </div>
            </div>

            {/* Right Panel - Auth Form (45%) */}
            <div className="w-full lg:w-[45%] h-full bg-bg-surface flex flex-col justify-center px-12 md:px-24 xl:px-32 relative z-10">
                <div className="mb-12">
                    <h2 className="font-body font-semibold text-xl tracking-wide text-white mb-2">
                        YGGDRASIL
                    </h2>
                    <p className="font-body font-light text-sm text-white/40">
                        BGU Academic Intelligence Platform
                    </p>
                </div>

                {/* Tab Switcher */}
                <div className="flex gap-8 mb-10 border-b border-border-subtle pb-1">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`font-body font-medium text-sm pb-3 border-b-2 transition-all ${isLogin
                            ? 'text-white border-gold-base'
                            : 'text-white/30 border-transparent hover:text-white/60'
                            }`}
                    >
                        Sign In
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={`font-body font-medium text-sm pb-3 border-b-2 transition-all ${!isLogin
                            ? 'text-white border-gold-base'
                            : 'text-white/30 border-transparent hover:text-white/60'
                            }`}
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-xs font-body"
                        >
                            {error}
                        </motion.div>
                    )}

                    <div className="space-y-5">

                        <div>
                            <label className="block font-body font-medium text-xs text-white/60 mb-2">Email</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-bg-elevated border border-border-default rounded-sm px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-gold-mid focus:ring-1 focus:ring-gold-mid/20 transition-all"
                                placeholder="student@bgu.ac.in"
                            />
                        </div>

                        {!isLogin && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="space-y-5"
                            >
                                <div>
                                    <label className="block font-body font-medium text-xs text-white/60 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-bg-elevated border border-border-default rounded-sm px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-gold-mid focus:ring-1 focus:ring-gold-mid/20 transition-all"
                                        placeholder="Jane Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block font-body font-medium text-xs text-white/60 mb-2">Department</label>
                                    <div className="relative">
                                        <select
                                            value={formData.department}
                                            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                            className="w-full bg-bg-elevated border border-border-default rounded-sm px-4 py-3 text-sm text-white appearance-none focus:outline-none focus:border-gold-mid focus:ring-1 focus:ring-gold-mid/20 transition-all cursor-pointer"
                                        >
                                            <option value="ENG">Engineering</option>
                                            <option value="ECO">Economics</option>
                                            <option value="MGT">Management</option>
                                            <option value="COM">Commerce</option>
                                            <option value="LAW">Law</option>
                                            <option value="COMM">Communication</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gold-mid text-xs">
                                            ▼
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gold-base hover:bg-gold-bright text-bg-void font-body font-semibold text-sm py-3 rounded-sm transition-all transform active:scale-[0.98] mt-4"
                    >
                        {isLogin ? 'Enter Yggdrasil' : 'Join the Realm'}
                    </button>

                    <div className="relative flex items-center py-4">
                        <div className="flex-grow border-t border-border-subtle"></div>
                        <span className="flex-shrink-0 mx-4 text-white/30 text-xs">or continue with</span>
                        <div className="flex-grow border-t border-border-subtle"></div>
                    </div>

                    <button
                        type="button"
                        className="w-full bg-transparent border border-border-default hover:border-border-strong hover:bg-bg-hover text-white font-body font-medium text-sm py-3 rounded-sm transition-all flex items-center justify-center gap-3"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M21.35 11.1h-9.17v2.98h5.24c-.22 1.25-.9 2.31-1.92 2.99l3.1 2.39C20.35 17.8 21.35 15.15 21.35 11.1zM12.18 21c2.58 0 4.75-.85 6.33-2.31l-3.1-2.39c-.84.57-1.93.91-3.23.91-2.48 0-4.59-1.68-5.35-3.95H3.69v2.46C5.37 19.34 8.56 21 12.18 21zm-5.35-6.26c-.19-.59-.3-1.22-.3-1.87s.11-1.28.3-1.87V8.54H3.69c-.77 1.54-1.21 3.28-1.21 5.12 0 1.84.44 3.58 1.21 5.12l3.14-2.47zM12.18 5.7c1.39 0 2.65.48 3.65 1.43l2.72-2.72C16.92 2.84 14.75 2 12.18 2 8.56 2 5.37 3.66 3.69 7.08l3.14 2.46c.76-2.27 2.87-3.95 5.35-3.95z" />
                        </svg>
                        Google
                    </button>

                    <div className="relative flex justify-center mt-6">
                        <button
                            type="button"
                            onClick={handleDevLogin}
                            className="text-[10px] uppercase tracking-wider text-white/20 hover:text-gold-mid transition-colors"
                        >
                            ⚡ Developer Bypass
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Auth;

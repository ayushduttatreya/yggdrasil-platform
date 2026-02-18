import { Link, useLocation } from 'react-router-dom';
import useStore from '../store/useStore';

const NavBar = ({ className = "left-0" }) => {
    const { user, logout } = useStore();
    const location = useLocation();
    const isAuthPage = location.pathname === '/auth';

    if (isAuthPage) return null;

    return (
        <nav className={`fixed top-0 right-0 z-50 flex items-center justify-between px-12 py-6 pointer-events-none ${className}`}>
            <div className="pointer-events-auto">
                <Link to="/" className="group block">
                    <h1 className="font-body font-semibold text-sm tracking-widest text-white group-hover:text-gold-shine transition-colors">
                        YGGDRASIL
                    </h1>
                    <div className="font-mono text-[10px] text-gold-mid tracking-widest mt-0.5">
                        BGU ACADEMIC
                    </div>
                </Link>
            </div>

            <div className="pointer-events-auto">
                {user ? (
                    <div className="flex items-center gap-6">
                        <span className="font-body text-xs text-white/50 tracking-wider">
                            {user.department} / {user.role?.toUpperCase()}
                        </span>
                        <button
                            onClick={logout}
                            className="font-body text-xs text-white/70 hover:text-white transition-colors tracking-wide"
                        >
                            SIGN OUT
                        </button>
                    </div>
                ) : (
                    <Link
                        to="/auth"
                        className="font-body text-xs text-white/70 hover:text-white transition-colors tracking-wide"
                    >
                        SIGN IN
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default NavBar;

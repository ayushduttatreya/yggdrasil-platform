import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import useStore from './store/useStore';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import SelectDept from './pages/SelectDept';
import DeptHub from './pages/DeptHub';
import Chat from './pages/Chat';
import Admin from './pages/Admin';

// Protected Route Component
const ProtectedRoute = () => {
  const { isAuthenticated, checkAuth, isLoading } = useStore();

  useEffect(() => {
    checkAuth();
  }, []);

  if (isLoading) return (
    <div className="h-screen bg-bg-void flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-2 border-gold-dim border-t-gold-base rounded-full animate-spin" />
        <span className="font-display text-gold-dim text-lg animate-pulse">Entering Realm...</span>
      </div>
    </div>
  );
  if (!isAuthenticated && !localStorage.getItem('token')) return <Navigate to="/auth" replace />;

  return <Outlet />;
};

const AdminRoute = () => {
  const { user } = useStore();
  if (user?.role !== 'admin') return <Navigate to="/" replace />;
  return <Outlet />;
};

function App() {
  const { checkAuth } = useStore();

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/select" element={<SelectDept />} />
          <Route path="/department/:deptId" element={<DeptHub />} />
          <Route path="/chat/:agentId" element={<Chat />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<Admin />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

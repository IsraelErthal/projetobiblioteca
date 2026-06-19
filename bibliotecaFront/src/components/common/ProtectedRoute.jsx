import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ admin = false }) {
  const { user, isAdmin } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return <Navigate to="/login" replace />;
  if (admin && !isAdmin) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-screen">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="min-w-0 flex-1 bg-surface pb-16 lg:pb-0">
        {isAdmin && (
          <button
            onClick={() => setMenuOpen(true)}
            className="m-3 flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm lg:hidden"
            aria-label="Abrir menu"
          >
            <Menu size={18} /> Menu
          </button>
        )}
        <Outlet />
      </main>
      {!isAdmin && <BottomNav />}
    </div>
  );
}
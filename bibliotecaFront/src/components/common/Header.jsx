import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Header({ title }) {
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-200/80 bg-white/90 px-4 py-4 backdrop-blur sm:px-6">
      <h1 className="truncate text-lg font-semibold text-slate-900 sm:text-xl">{title}</h1>
      <div className="flex shrink-0 items-center gap-3">
        <div className="text-right text-sm">
          <div className="max-w-[32vw] truncate font-semibold text-slate-800 sm:max-w-none">{user?.name}</div>
          <div className="text-slate-500">{user?.role}</div>
        </div>
        <button
          onClick={logout}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-status-reserved"
          aria-label="Sair"
          title="Sair"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}

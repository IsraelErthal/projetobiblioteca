import { CalendarCheck, ChartColumn, DoorOpen, Laptop, LogOut, Users, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const items = [
  ['/rooms', 'Salas', DoorOpen, false],
  ['/computers', 'Computadores', Laptop, false],
  ['/my-reservations', 'Reservas', CalendarCheck, false],
  ['/admin/rooms', 'Salas admin', DoorOpen, true],
  ['/admin/computers', 'PCs admin', Laptop, true],
  ['/admin/approvals', 'Aprovações', CalendarCheck, true],
  ['/admin/users', 'Usuários', Users, true],
  ['/admin/reports', 'Relatórios', ChartColumn, true]
];

export default function Sidebar({ open = false, onClose }) {
  const { isAdmin, logout } = useAuth();
  const visibleItems = items.filter(([, , , admin]) => !admin || isAdmin);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white px-3 py-4 text-slate-900 shadow-2xl shadow-slate-900/10 transition-transform duration-200 lg:static lg:translate-x-0 lg:shadow-none ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-3 pb-5">
          <span className="text-xl font-bold leading-tight text-primary">Biblioteca<br />SESI/SENAI</span>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Fechar menu">
            <X size={20} />
          </button>
        </div>
        <nav className="grid gap-1 overflow-y-auto">
          {visibleItems.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-primary text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'}`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <button onClick={logout} className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-status-reserved">
          <LogOut size={18} /> Sair
        </button>
      </aside>
    </>
  );
}

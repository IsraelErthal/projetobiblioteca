import { CalendarCheck, DoorOpen, Laptop } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const items = [
  ['/rooms', 'Salas', DoorOpen],
  ['/computers', 'PCs', Laptop],
  ['/my-reservations', 'Reservas', CalendarCheck]
];

export default function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      aria-label="Navegação principal"
    >
      {items.map(([to, label, Icon]) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 py-2 text-xs font-medium ${isActive ? 'text-primary' : 'text-slate-500'}`
          }
        >
          <Icon size={20} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

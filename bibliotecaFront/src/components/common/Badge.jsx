const colors = {
  AVAILABLE: 'bg-status-available/10 text-green-700',
  RESERVED: 'bg-status-reserved/10 text-red-700',
  UNAVAILABLE: 'bg-status-unavailable/20 text-slate-700',
  PENDING_APPROVAL: 'bg-status-pending/15 text-amber-700',
  CONFIRMED: 'bg-status-available/10 text-green-700',
  AWAITING_CHECKIN: 'bg-status-checkin/10 text-violet-700',
  CHECKED_IN: 'bg-primary/10 text-primary',
  COMPLETED: 'bg-slate-100 text-slate-700',
  CANCELLED_AUTO: 'bg-red-50 text-red-700',
  CANCELLED_USER: 'bg-red-50 text-red-700',
  REJECTED: 'bg-red-50 text-red-700'
};

const labels = {
  AVAILABLE: 'Disponível',
  RESERVED: 'Reservado',
  UNAVAILABLE: 'Indisponível',
  PENDING_APPROVAL: 'Pendente',
  CONFIRMED: 'Confirmada',
  AWAITING_CHECKIN: 'Aguardando check-in',
  CHECKED_IN: 'Check-in feito',
  COMPLETED: 'Concluída',
  CANCELLED_AUTO: 'Cancelada',
  CANCELLED_USER: 'Cancelada',
  REJECTED: 'Rejeitada'
};

export default function Badge({ value }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${colors[value] || 'bg-slate-100 text-slate-700'}`}>{labels[value] || value}</span>;
}

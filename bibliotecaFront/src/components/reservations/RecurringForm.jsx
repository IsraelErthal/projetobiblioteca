export default function RecurringForm({ register, error }) {
  const days = [
    ['MONDAY', 'Seg'],
    ['TUESDAY', 'Ter'],
    ['WEDNESDAY', 'Qua'],
    ['THURSDAY', 'Qui'],
    ['FRIDAY', 'Sex']
  ];
  return (
    <div className="grid gap-3 rounded-md border border-primary/15 bg-primary/5 p-3">
      <div className="flex flex-wrap gap-2">
        {days.map(([value, label]) => <label key={value} className="flex items-center gap-2 text-sm"><input type="checkbox" value={value} {...register('dayOfWeek')} />{label}</label>)}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">Início<input type="date" className="rounded-xl border-slate-300" {...register('startDate')} /></label>
        <label className="grid gap-1 text-sm">Fim<input type="date" className="rounded-xl border-slate-300" {...register('endDate')} /></label>
      </div>
      {error && <span className="text-xs text-status-reserved">{error}</span>}
    </div>
  );
}

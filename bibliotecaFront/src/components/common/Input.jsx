export default function Input({ label, error, className = '', ...props }) {
  return (
    <label className="grid gap-1 text-sm font-medium text-slate-700">
      {label}
      <input className={`rounded-xl border-slate-300 bg-white text-sm shadow-sm shadow-slate-900/5 focus:border-primary-light focus:ring-primary-light ${error ? 'border-status-reserved' : ''} ${className}`} {...props} />
      {error && <span className="text-xs text-status-reserved">{error}</span>}
    </label>
  );
}

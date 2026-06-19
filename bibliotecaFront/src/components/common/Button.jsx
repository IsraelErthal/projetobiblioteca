const variants = {
  primary: 'bg-primary text-white shadow-sm shadow-primary/20 hover:bg-primary-light',
  secondary: 'bg-white text-primary border border-primary/20 hover:bg-slate-50',
  danger: 'bg-status-reserved text-white shadow-sm shadow-red-500/20 hover:bg-red-600',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100'
};

export default function Button({ variant = 'primary', className = '', ...props }) {
  return <button className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`} {...props} />;
}

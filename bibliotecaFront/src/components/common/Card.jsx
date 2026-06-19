export default function Card({ className = '', ...props }) {
  return <section className={`rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/5 ${className}`} {...props} />;
}

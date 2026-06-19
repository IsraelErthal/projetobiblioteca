import Card from '../common/Card';

export default function StatsCard({ label, value, icon: Icon }) {
  return <Card><div className="flex items-start justify-between gap-3"><div className="text-sm font-medium text-slate-500">{label}</div>{Icon && <span className="rounded-xl bg-primary/10 p-2 text-primary"><Icon size={18} /></span>}</div><div className="mt-2 text-3xl font-bold text-primary">{value}</div></Card>;
}

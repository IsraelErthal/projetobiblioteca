import { useQuery } from '@tanstack/react-query';
import { subDays, format, eachDayOfInterval, parseISO } from 'date-fns';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CalendarDays, Monitor, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { listReservations } from '../../api/reservations';
import { usageReport, userReport } from '../../api/reports';
import Card from '../../components/common/Card';
import Header from '../../components/common/Header';
import StatsCard from '../../components/admin/StatsCard';
import { asArray } from '../../utils/apiData';

const chartColors = ['#1B3A6B', '#2E6DB4', '#16A34A', '#F97316', '#8B5CF6', '#E11D48', '#64748B'];
const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export default function AdminReports() {
  const today = format(new Date(), 'yyyy-MM-dd');
  const [start, setStart] = useState(format(subDays(new Date(), 7), 'yyyy-MM-dd'));
  const [end, setEnd] = useState(today);
  const [spaceType, setSpaceType] = useState('ROOM');

  const users = useQuery({ queryKey: ['report-users'], queryFn: userReport });
  const usage = useQuery({
    queryKey: ['report-usage', start, end, spaceType],
    queryFn: () => usageReport({ start, end, spaceType })
  });
  const reservations = useQuery({
    queryKey: ['report-reservations', spaceType],
    queryFn: () => listReservations({ spaceType, size: 1000, page: 0 })
  });

  const rows = asArray(reservations.data);
  const filtered = useMemo(() => {
    const begin = parseISO(start);
    const finish = parseISO(end);
    finish.setHours(23, 59, 59, 999);
    return rows.filter((r) => {
      const date = new Date(r.startTime);
      return date >= begin && date <= finish && !['CANCELLED_AUTO', 'CANCELLED_USER', 'REJECTED'].includes(r.status);
    });
  }, [rows, start, end]);

  const daily = useMemo(() => {
    const days = eachDayOfInterval({ start: parseISO(start), end: parseISO(end) });
    let previous = 0;
    return days.map((day) => {
      const key = format(day, 'yyyy-MM-dd');
      const total = filtered.filter((r) => r.startTime?.startsWith(key)).length;
      const variation = previous === 0 ? (total > 0 ? 100 : 0) : Math.round(((total - previous) / previous) * 100);
      previous = total;
      return { dia: format(day, 'dd/MM'), total, variacao: variation };
    });
  }, [filtered, start, end]);

  const hours = useMemo(() => toPie(filtered, (r) => `${String(new Date(r.startTime).getHours()).padStart(2, '0')}:00`), [filtered]);
  const weekdays = useMemo(() => toPie(filtered, (r) => dayNames[new Date(r.startTime).getDay()]), [filtered]);
  const userRows = asArray(users.data);
  const usageRows = asArray(usage.data);
  const totalUsers = userRows.find((row) => row.label === 'Usuarios')?.total || userRows[0]?.total || 0;
  const weekUsers = userRows.find((row) => row.label === 'Novos esta semana')?.total || userRows[1]?.total || 0;
  const totalReservations = usageRows[0]?.total ?? filtered.length;

  return (
    <>
      <Header title="Relatórios" />
      <div className="grid gap-4 p-4 sm:p-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard label="Quantidade total de usuários" value={totalUsers} icon={Users} />
          <StatsCard label="Novos usuários essa semana" value={weekUsers} icon={Users} />
          <StatsCard label={`Reservas de ${spaceType === 'ROOM' ? 'salas' : 'computadores'}`} value={totalReservations} icon={Monitor} />
          <StatsCard label="Período analisado" value={`${format(parseISO(start), 'dd/MM')} - ${format(parseISO(end), 'dd/MM')}`} icon={CalendarDays} />
        </div>

        <Card className="grid gap-4 md:grid-cols-[1fr_1fr_1fr]">
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Reservas</h2>
            <p className="mt-1 text-sm text-slate-600">Selecione o período e o tipo de espaço para calcular o total.</p>
          </div>
          <label className="grid gap-1 text-sm font-medium text-slate-700">De
            <input className="rounded-xl border-slate-300" type="date" value={start} max={end} onChange={(e) => setStart(e.target.value)} />
          </label>
          <label className="grid gap-1 text-sm font-medium text-slate-700">Até
            <input className="rounded-xl border-slate-300" type="date" value={end} min={start} onChange={(e) => setEnd(e.target.value)} />
          </label>
          <label className="grid gap-1 text-sm font-medium text-slate-700">Tipo
            <select className="rounded-xl border-slate-300" value={spaceType} onChange={(e) => setSpaceType(e.target.value)}>
              <option value="ROOM">Salas</option>
              <option value="COMPUTER">Computadores</option>
            </select>
          </label>
        </Card>

        <div className="grid gap-4 xl:grid-cols-2">
          <ChartCard title="Variação diária de reservas">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="dia" />
                <YAxis tickFormatter={(value) => `${value}%`} />
                <Tooltip formatter={(value, name) => [name === 'variacao' ? `${value}%` : value, name === 'variacao' ? 'Variação' : 'Total']} />
                <Bar dataKey="variacao" radius={[8, 8, 0, 0]} fill="#2E6DB4" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Horários com mais reservas">
            <PieView data={hours} />
          </ChartCard>
          <ChartCard title="Dias da semana com mais reservas">
            <PieView data={weekdays} />
          </ChartCard>
        </div>
      </div>
    </>
  );
}

function toPie(rows, getName) {
  const map = new Map();
  rows.forEach((row) => {
    const name = getName(row);
    map.set(name, (map.get(name) || 0) + 1);
  });
  return Array.from(map, ([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

function ChartCard({ title, children }) {
  return <Card className="grid gap-3"><h2 className="text-sm font-semibold text-slate-900">{title}</h2>{children}</Card>;
}

function PieView({ data }) {
  if (data.length === 0) return <div className="grid h-[280px] place-items-center text-sm text-slate-500">Sem dados no período.</div>;
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={96} paddingAngle={2}>
          {data.map((entry, index) => <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />)}
        </Pie>
        <Tooltip formatter={(value) => [value, 'Reservas']} />
      </PieChart>
    </ResponsiveContainer>
  );
}

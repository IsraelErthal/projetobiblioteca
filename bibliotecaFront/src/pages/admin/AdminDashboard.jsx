import { useQuery } from '@tanstack/react-query';
import { pendingApprovals } from '../../api/reservations';
import { usageReport, userReport } from '../../api/reports';
import Header from '../../components/common/Header';
import StatsCard from '../../components/admin/StatsCard';
import UsageChart from '../../components/admin/UsageChart';
import UserTypeChart from '../../components/admin/UserTypeChart';

export default function AdminDashboard() {
  const users = useQuery({ queryKey: ['report-users'], queryFn: userReport });
  const usage = useQuery({ queryKey: ['report-usage'], queryFn: () => usageReport({}) });
  const pending = useQuery({ queryKey: ['approvals'], queryFn: pendingApprovals, refetchInterval: 120000 });
  return <><Header title="Admin" /><div className="grid gap-4 p-6 xl:grid-cols-4"><StatsCard label="Usuarios" value={users.data?.[0]?.total || 0} /><StatsCard label="Ativas hoje" value="-" /><StatsCard label="Ocupacao semanal" value={`${usage.data?.[0]?.percentage || 0}%`} /><StatsCard label="Pendencias" value={pending.data?.length || 0} /><div className="xl:col-span-2"><UsageChart data={usage.data || []} /></div><div className="xl:col-span-2"><UserTypeChart data={users.data || []} /></div></div></>;
}

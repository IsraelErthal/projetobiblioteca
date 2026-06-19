import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Inbox } from 'lucide-react';
import { useState } from 'react';
import { approveReservation, pendingApprovals, rejectReservation } from '../../api/reservations';
import ApprovalCard from '../../components/admin/ApprovalCard';
import Button from '../../components/common/Button';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';

export default function AdminApprovals() {
  const qc = useQueryClient();
  const [rejectId, setRejectId] = useState(null);
  const [note, setNote] = useState('');
  const approvals = useQuery({ queryKey: ['approvals'], queryFn: pendingApprovals, refetchInterval: 120000 });
  const approve = useMutation({ mutationFn: approveReservation, onSuccess: () => qc.invalidateQueries({ queryKey: ['approvals'] }) });
  const reject = useMutation({ mutationFn: () => rejectReservation(rejectId, note), onSuccess: () => { setRejectId(null); qc.invalidateQueries({ queryKey: ['approvals'] }); } });
  const items = approvals.data || [];
  return <><Header title="Aprovações" /><div className="grid gap-4 p-4 sm:p-6">{items.map((r) => <ApprovalCard key={r.id} reservation={r} onApprove={approve.mutate} onReject={setRejectId} />)}{!approvals.isLoading && items.length === 0 && <div className="grid place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500"><Inbox className="mb-3 text-slate-400" size={32} /><p className="font-medium text-slate-700">Sem reservas para aprovar no momento</p></div>}</div><Modal open={!!rejectId} title="Rejeitar reserva" onClose={() => setRejectId(null)}><div className="grid gap-4"><Input label="Observação" value={note} onChange={(e) => setNote(e.target.value)} /><Button variant="danger" onClick={reject.mutate}>Rejeitar</Button></div></Modal></>;
}

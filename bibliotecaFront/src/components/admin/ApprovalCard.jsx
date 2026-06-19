import Button from '../common/Button';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDateTime } from '../../utils/formatters';

export default function ApprovalCard({ reservation, onApprove, onReject }) {
  return <Card className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-center"><div><div className="font-semibold text-slate-900">{reservation.userName}</div><div className="text-sm text-slate-500">{reservation.spaceName || `Espaço #${reservation.spaceId}`} - {formatDateTime(reservation.startTime)}</div></div><Badge value={reservation.status} /><div className="flex gap-2"><Button onClick={() => onApprove(reservation.id)}>Aprovar</Button><Button variant="danger" onClick={() => onReject(reservation.id)}>Rejeitar</Button></div></Card>;
}

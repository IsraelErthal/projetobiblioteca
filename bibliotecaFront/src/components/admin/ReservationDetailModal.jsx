import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { approveReservation, cancelReservation, rejectReservation } from '../../api/reservations';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';
import { formatDateTime } from '../../utils/formatters';

export default function ReservationDetailModal({ open, reservation, spaceName, spaceType, onClose }) {
  const qc = useQueryClient();

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['agenda-reservations', spaceType] });
    qc.invalidateQueries({ queryKey: ['my-reservations'] });
  };

  const approve = useMutation({
    mutationFn: () => approveReservation(reservation.id),
    onSuccess: () => { toast.success('Reserva aprovada.'); invalidate(); onClose(); }
  });

  const reject = useMutation({
    mutationFn: () => rejectReservation(reservation.id),
    onSuccess: () => { toast.success('Reserva rejeitada.'); invalidate(); onClose(); }
  });

  const cancel = useMutation({
    mutationFn: () => cancelReservation(reservation.id),
    onSuccess: () => { toast.success('Reserva cancelada.'); invalidate(); onClose(); }
  });

  if (!reservation) return null;
  const busy = approve.isPending || reject.isPending || cancel.isPending;
  const canApproveReject = reservation.status === 'PENDING_APPROVAL';
  const canCancel = ['CONFIRMED', 'AWAITING_CHECKIN', 'PENDING_APPROVAL'].includes(reservation.status);

  return (
    <Modal open={open} title="Detalhes da reserva" onClose={onClose}>
      <div className="grid gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-900">{spaceName}</h3>
            <p className="text-sm text-slate-500">{reservation.userName}</p>
          </div>
          <Badge value={reservation.status} />
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-slate-500">Início</dt>
            <dd className="font-medium text-slate-800">{formatDateTime(reservation.startTime)}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Fim</dt>
            <dd className="font-medium text-slate-800">{formatDateTime(reservation.endTime)}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Pessoas</dt>
            <dd className="font-medium text-slate-800">{reservation.peopleCount}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Telefone</dt>
            <dd className="font-medium text-slate-800">{reservation.userPhone || '-'}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-slate-500">E-mail</dt>
            <dd className="break-words font-medium text-slate-800">{reservation.userEmail || '-'}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Recorrente</dt>
            <dd className="font-medium text-slate-800">{reservation.recurring ? 'Sim' : 'Não'}</dd>
          </div>
        </dl>

        {reservation.adminNote && (
          <div className="rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-600">
            <span className="font-medium">Observação: </span>{reservation.adminNote}
          </div>
        )}

        {(canApproveReject || canCancel) && (
          <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
            {canApproveReject && (
              <>
                <Button variant="danger" disabled={busy} onClick={() => reject.mutate()}>Rejeitar</Button>
                <Button variant="primary" disabled={busy} onClick={() => approve.mutate()}>Aprovar</Button>
              </>
            )}
            {canCancel && !canApproveReject && (
              <Button variant="danger" disabled={busy} onClick={() => cancel.mutate()}>Cancelar reserva</Button>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}

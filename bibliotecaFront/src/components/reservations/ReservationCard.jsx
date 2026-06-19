import { useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { checkinReservation } from '../../api/reservations';
import Badge from '../common/Badge';
import Card from '../common/Card';
import { formatDateTime } from '../../utils/formatters';
import CheckinTimer from './CheckinTimer';

const spaceLabels = {
  ROOM: 'Sala',
  COMPUTER: 'Computador'
};

export default function ReservationCard({ reservation }) {
  const qc = useQueryClient();
  const checkin = useMutation({
    mutationFn: () => checkinReservation(reservation.id),
    onSuccess: () => { toast.success('Check-in realizado.'); qc.invalidateQueries({ queryKey: ['my-reservations'] }); }
  });

  const handleDone = useCallback(() => {
    qc.invalidateQueries({ queryKey: ['my-reservations'] });
  }, [qc]);

  return (
    <Card className="grid gap-3">
      <div className="flex justify-between gap-3">
        <div>
          <h3 className="font-semibold">{reservation.spaceName || `${spaceLabels[reservation.spaceType] || 'Espaço'} #${reservation.spaceId}`}</h3>
          <p className="text-sm text-slate-500">{formatDateTime(reservation.startTime)} - {formatDateTime(reservation.endTime)}</p>
        </div>
        <Badge value={reservation.status} />
      </div>
      <p className="text-sm text-slate-600">{reservation.peopleCount} pessoa(s)</p>
      {reservation.status === 'AWAITING_CHECKIN' && (
        <CheckinTimer
          deadline={reservation.checkinDeadline}
          onCheckin={checkin.mutate}
          onDone={handleDone}
        />
      )}
    </Card>
  );
}

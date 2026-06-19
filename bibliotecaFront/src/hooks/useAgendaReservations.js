import { useQuery } from '@tanstack/react-query';
import { listReservations } from '../api/reservations';
import { listRooms } from '../api/rooms';
import { listComputers } from '../api/computers';
import { asArray } from '../utils/apiData';

const statusColors = {
  PENDING_APPROVAL: '#d97706',
  CONFIRMED: '#16a34a',
  AWAITING_CHECKIN: '#7c3aed',
  CHECKED_IN: '#2563eb',
  COMPLETED: '#64748b',
  CANCELLED_AUTO: '#ef4444',
  CANCELLED_USER: '#ef4444',
  REJECTED: '#ef4444'
};

export default function useAgendaReservations(spaceType) {
  const spacesQuery = useQuery({
    queryKey: ['agenda-spaces', spaceType],
    queryFn: () => (spaceType === 'ROOM' ? listRooms() : listComputers())
  });

  const reservationsQuery = useQuery({
    queryKey: ['agenda-reservations', spaceType],
    queryFn: () => listReservations({ spaceType, size: 1000, page: 0 }),
    refetchInterval: 60000
  });

  const spaces = asArray(spacesQuery.data);
  const spaceNameById = new Map(spaces.map((s) => [s.id, spaceType === 'ROOM' ? s.name : s.identifier]));

  const reservationsRaw = asArray(reservationsQuery.data);
  const activeReservations = reservationsRaw.filter(
    (r) => !['CANCELLED_AUTO', 'CANCELLED_USER', 'REJECTED'].includes(r.status)
  );

  const events = activeReservations.map((r) => ({
    id: String(r.id),
    title: `${spaceNameById.get(r.spaceId) ?? `#${r.spaceId}`} · ${r.userName}`,
    start: r.startTime,
    end: r.endTime,
    backgroundColor: statusColors[r.status] ?? '#64748b',
    borderColor: statusColors[r.status] ?? '#64748b',
    extendedProps: {
      reservation: { ...r, spaceName: spaceNameById.get(r.spaceId) ?? `#${r.spaceId}` },
      spaceName: spaceNameById.get(r.spaceId) ?? `#${r.spaceId}`
    }
  }));

  return {
    events,
    spaces,
    isLoading: spacesQuery.isLoading || reservationsQuery.isLoading,
    isError: spacesQuery.isError || reservationsQuery.isError,
    refetch: () => {
      spacesQuery.refetch();
      reservationsQuery.refetch();
    }
  };
}

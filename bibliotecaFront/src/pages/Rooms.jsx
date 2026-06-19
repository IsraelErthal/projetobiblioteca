import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { listRooms } from '../api/rooms';
import AvailabilityCalendar from '../components/calendar/AvailabilityCalendar';
import Header from '../components/common/Header';
import Modal from '../components/common/Modal';
import ReservationForm from '../components/reservations/ReservationForm';
import SpaceGrid from '../components/spaces/SpaceGrid';
import { asArray } from '../utils/apiData';

export default function Rooms() {
  const { data, isLoading } = useQuery({ queryKey: ['rooms'], queryFn: listRooms });
  const rooms = asArray(data);
  const [space, setSpace] = useState(null);
  const [slot, setSlot] = useState(null);
  return <><Header title="Salas" /><div className="p-4 sm:p-6"><SpaceGrid spaces={rooms} type="ROOM" isLoading={isLoading} onReserve={setSpace} /></div><Modal open={!!space} title={`Reservar ${space?.name}`} onClose={() => setSpace(null)}>{space && <div className="grid gap-5"><AvailabilityCalendar spaceType="ROOM" spaceId={space.id} onSelect={(s) => setSlot(s.startTime)} /><ReservationForm space={space} spaceType="ROOM" selectedSlot={slot} onDone={() => setSpace(null)} /></div>}</Modal></>;
}

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { listComputers } from '../api/computers';
import AvailabilityCalendar from '../components/calendar/AvailabilityCalendar';
import Header from '../components/common/Header';
import Modal from '../components/common/Modal';
import ReservationForm from '../components/reservations/ReservationForm';
import SpaceGrid from '../components/spaces/SpaceGrid';
import { asArray } from '../utils/apiData';

export default function Computers() {
  const { data, isLoading } = useQuery({ queryKey: ['computers'], queryFn: listComputers });
  const computers = asArray(data);
  const [space, setSpace] = useState(null);
  const [slot, setSlot] = useState(null);
  return <><Header title="Computadores" /><div className="p-4 sm:p-6"><SpaceGrid spaces={computers} type="COMPUTER" isLoading={isLoading} onReserve={setSpace} /></div><Modal open={!!space} title={`Reservar ${space?.identifier}`} onClose={() => setSpace(null)}>{space && <div className="grid gap-5"><AvailabilityCalendar spaceType="COMPUTER" spaceId={space.id} onSelect={(s) => setSlot(s.startTime)} /><ReservationForm space={space} spaceType="COMPUTER" selectedSlot={slot} onDone={() => setSpace(null)} /></div>}</Modal></>;
}

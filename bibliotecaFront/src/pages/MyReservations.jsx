import { useQuery } from '@tanstack/react-query';
import { myReservations } from '../api/reservations';
import Header from '../components/common/Header';
import ReservationCard from '../components/reservations/ReservationCard';

export default function MyReservations() {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ['my-reservations'],
    queryFn: myReservations,
    refetchInterval: 60000
  });

  return (
    <>
      <Header title="Minhas reservas" />
      <div className="p-6">
        {isLoading && <p className="text-sm text-slate-500">Carregando...</p>}
        {isError && <p className="text-sm text-status-reserved">Erro ao carregar suas reservas.</p>}
        {!isLoading && !isError && data.length === 0 && (
          <p className="text-sm text-slate-500">Você ainda não possui reservas.</p>
        )}
        <div className="grid gap-4 xl:grid-cols-2">
          {data.map((r) => <ReservationCard key={r.id} reservation={r} />)}
        </div>
      </div>
    </>
  );
} 
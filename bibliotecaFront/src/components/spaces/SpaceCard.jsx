import Badge from '../common/Badge';
import Button from '../common/Button';
import Card from '../common/Card';

export default function SpaceCard({ space, type, onReserve, actionLabel = 'Reservar' }) {
  return (
    <Card className="grid gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{space.name || space.identifier}</h3>
          <p className="text-sm text-slate-500">{type === 'ROOM' ? `${space.capacity} pessoas` : space.location}</p>
        </div>
        <Badge value={space.status} />
      </div>
      <p className="min-h-10 text-sm text-slate-600">{space.description || 'Equipamento para uso educacional.'}</p>
      <Button disabled={actionLabel === 'Reservar' && space.status === 'UNAVAILABLE'} onClick={() => onReserve(space)}>{actionLabel}</Button>
    </Card>
  );
}

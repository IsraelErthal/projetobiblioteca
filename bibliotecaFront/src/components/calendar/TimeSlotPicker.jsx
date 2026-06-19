import Badge from '../common/Badge';
import Button from '../common/Button';

export default function TimeSlotPicker({ slots = [], onPick }) {
  return (
    <div className="grid max-h-80 gap-2 overflow-auto">
      {slots.map((slot) => (
        <Button key={slot.startTime} variant="secondary" disabled={slot.status !== 'AVAILABLE'} onClick={() => onPick(slot)}>
          {new Date(slot.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          <Badge value={slot.status} />
        </Button>
      ))}
    </div>
  );
}

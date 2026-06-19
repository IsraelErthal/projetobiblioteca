import Button from '../common/Button';
import useCountdown from '../../hooks/useCountdown';

export default function CheckinTimer({ deadline, onCheckin, onDone }) {
  const { label, ms } = useCountdown(deadline, onDone);
  return (
    <div className="flex flex-col gap-2 rounded-xl bg-violet-50 px-3 py-2 text-sm text-violet-800 sm:flex-row sm:items-center sm:justify-between">
      <span>Check-in: {label}</span>
      <Button disabled={ms === 0} onClick={onCheckin}>Realizar Check-in</Button>
    </div>
  );
}

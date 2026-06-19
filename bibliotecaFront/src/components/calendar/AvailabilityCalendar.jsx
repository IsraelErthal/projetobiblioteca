import { useState } from 'react';
import useAvailability from '../../hooks/useAvailability';
import { dateParam } from '../../utils/formatters';

const formatTime = (value) => new Date(value).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

export default function AvailabilityCalendar({ spaceType, spaceId, date = new Date(), onSelect }) {
  const [selectedDate, setSelectedDate] = useState(dateParam(date));
  const { data = [], isLoading } = useAvailability(spaceType, spaceId, selectedDate);

  return (
    <section className="grid gap-3">
      <label className="grid gap-1 text-sm font-medium text-slate-700">
        Data
        <input
          type="date"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
          className="w-44 rounded-md border-slate-300 bg-white text-sm shadow-sm focus:border-primary-light focus:ring-primary-light"
        />
      </label>
      <div className="grid max-h-80 grid-cols-2 gap-2 overflow-y-auto rounded-md border border-slate-200 bg-white p-3 sm:grid-cols-3 md:grid-cols-4">
        {isLoading && <p className="col-span-full py-6 text-center text-sm text-slate-500">Carregando horarios...</p>}
        {!isLoading && data.map((slot) => {
          const available = slot.status === 'AVAILABLE';
          return (
            <button
              key={slot.startTime}
              type="button"
              disabled={!available}
              onClick={() => onSelect?.(slot)}
              className={`rounded-md border px-3 py-2 text-sm font-semibold transition ${
                available
                  ? 'border-status-available/30 bg-status-available/10 text-green-700 hover:bg-status-available hover:text-white'
                  : 'border-status-reserved/20 bg-status-reserved/10 text-red-700 opacity-70'
              }`}
            >
              {formatTime(slot.startTime)}
            </button>
          );
        })}
      </div>
    </section>
  );
}

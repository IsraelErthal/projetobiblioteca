import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';
import { createRecurringReservation, createReservation } from '../../api/reservations';
import Button from '../common/Button';
import Input from '../common/Input';
import { computerDurationOptions, roomDurationOptions } from '../../utils/timeSlots';
import RecurringForm from './RecurringForm';
import { formatDateTime } from '../../utils/formatters';

const baseSchema = z.object({
  startTime: z.string().min(1),
  durationMinutes: z.coerce.number().min(1),
  peopleCount: z.coerce.number().min(1),
  recurring: z.boolean().optional(),
  dayOfWeek: z.array(z.string()).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional()
});

export default function ReservationForm({ space, spaceType, selectedSlot, onDone }) {
  const qc = useQueryClient();
  const maxPeople = spaceType === 'ROOM' ? 5 : 2;
  const durationOptions = spaceType === 'ROOM' ? roomDurationOptions : computerDurationOptions;
  const schema = baseSchema
    .refine((data) => Number(data.peopleCount) <= maxPeople, { path: ['peopleCount'], message: `Máximo de ${maxPeople} pessoas` })
    .refine((data) => spaceType !== 'ROOM' || [20, 40].includes(Number(data.durationMinutes)) || Number(data.durationMinutes) % 60 === 0, {
      path: ['durationMinutes'],
      message: 'Sala aceita 20, 40 ou multiplos de 60 minutos'
    })
    .refine((data) => !data.recurring || (data.dayOfWeek?.length && data.startDate && data.endDate), {
      path: ['dayOfWeek'],
      message: 'Informe dias e periodo da recorrencia'
    });
  const { register, watch, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      startTime: selectedSlot ? selectedSlot.slice(0, 16) : '',
      durationMinutes: 60,
      peopleCount: 1,
      recurring: false,
      dayOfWeek: []
    }
  });
  const values = watch();

  useEffect(() => {
    if (selectedSlot) setValue('startTime', selectedSlot.slice(0, 16), { shouldValidate: true });
  }, [selectedSlot, setValue]);
  const needsApproval = values.recurring || Number(values.durationMinutes) > 120;
  const mutation = useMutation({
    mutationFn: (payload) => values.recurring ? createRecurringReservation(payload) : createReservation(payload),
    onSuccess: () => {
      toast.success('Reserva enviada.');
      qc.invalidateQueries();
      onDone?.();
    }
  });

  const submit = (data) => {
    const base = { spaceId: space.id, spaceType, durationMinutes: Number(data.durationMinutes), peopleCount: Number(data.peopleCount) };
    if (data.recurring) {
      mutation.mutate({ ...base, dayOfWeek: data.dayOfWeek, startTime: data.startTime.slice(11, 16), startDate: data.startDate, endDate: data.endDate });
    } else {
      mutation.mutate({ ...base, startTime: data.startTime });
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-4">
      <input type="hidden" {...register('startTime')} />
      <div className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700">
        <span className="font-medium">Horário selecionado: </span>
        {values.startTime ? formatDateTime(values.startTime) : 'Selecione um horário na agenda'}
        {errors.startTime && <span className="mt-1 block text-xs text-status-reserved">{errors.startTime.message}</span>}
      </div>
      <label className="grid gap-1 text-sm font-medium text-slate-700">Duração
        <select className="rounded-xl border-slate-300" {...register('durationMinutes')}>{durationOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
        {errors.durationMinutes && <span className="text-xs text-status-reserved">{errors.durationMinutes.message}</span>}
      </label>
      <Input label="Pessoas" type="number" max={maxPeople} error={errors.peopleCount?.message} {...register('peopleCount')} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register('recurring')} />Reserva recorrente</label>
      {values.recurring && <RecurringForm register={register} error={errors.dayOfWeek?.message} />}
      {needsApproval && <div className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800">Esta reserva requer aprovação do administrador.</div>}
      <Button disabled={mutation.isPending}>{mutation.isPending ? 'Enviando...' : 'Confirmar reserva'}</Button>
    </form>
  );
}

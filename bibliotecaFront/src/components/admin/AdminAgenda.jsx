import { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import ptBrLocale from '@fullcalendar/core/locales/pt-br';
import { Settings } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../common/Button';
import Header from '../common/Header';
import Spinner from '../common/Spinner';
import CRUDModal from './CRUDModal';
import ReservationDetailModal from './ReservationDetailModal';
import useAgendaReservations from '../../hooks/useAgendaReservations';
import { saveRoom, deleteRoom } from '../../api/rooms';
import { saveComputer, deleteComputer } from '../../api/computers';

const labels = {
  ROOM: { title: 'Agenda de salas', manage: 'Gerenciar salas', entity: 'sala' },
  COMPUTER: { title: 'Agenda de computadores', manage: 'Gerenciar computadores', entity: 'computador' }
};

export default function AdminAgenda({ spaceType }) {
  const { events, spaces, isLoading, isError, refetch } = useAgendaReservations(spaceType);
  const [selected, setSelected] = useState(null);
  const [manageOpen, setManageOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const text = labels[spaceType];

  const handleEventClick = (info) => {
    const { reservation, spaceName } = info.event.extendedProps;
    setSelected({ reservation, spaceName });
  };

  const saveSpace = async (data) => {
    try {
      if (spaceType === 'ROOM') {
        await saveRoom({ ...data, capacity: Number(data.capacity) }, editing?.id);
      } else {
        await saveComputer(data, editing?.id);
      }
      toast.success(editing ? `${text.entity} atualizado(a).` : `${text.entity} criado(a).`);
      setEditing(null);
      refetch();
    } catch {
      toast.error('Não foi possível salvar.');
    }
  };

  const removeSpace = async (id) => {
    if (!window.confirm('Remover este item? Esta ação não pode ser desfeita.')) return;
    try {
      if (spaceType === 'ROOM') await deleteRoom(id);
      else await deleteComputer(id);
      toast.success('Removido com sucesso.');
      refetch();
    } catch {
      toast.error('Não foi possível remover.');
    }
  };

  return (
    <>
      <Header title={text.title} />
      <div className="grid gap-4 p-4 sm:p-6">
        <div className="flex justify-end">
          <Button variant="secondary" onClick={() => setManageOpen(true)}>
            <Settings size={16} /> {text.manage}
          </Button>
        </div>

        {isLoading && (
          <div className="grid place-items-center py-16"><Spinner /></div>
        )}
        {isError && (
          <p className="text-sm text-status-reserved">Não foi possível carregar a agenda. Tente novamente.</p>
        )}

        {!isLoading && !isError && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
            <div className="min-w-[640px]">
              <FullCalendar
                plugins={[timeGridPlugin, interactionPlugin]}
                initialView="timeGridWeek"
                headerToolbar={{ left: 'prev,next today', center: 'title', right: '' }}
                locale={ptBrLocale}
                allDaySlot={false}
                slotMinTime="07:00:00"
                slotMaxTime="22:00:00"
                slotDuration="00:20:00"
                height="auto"
                nowIndicator
                events={events}
                eventClick={handleEventClick}
                eventDisplay="block"
              />
            </div>
          </div>
        )}
      </div>

      <ReservationDetailModal
        open={Boolean(selected)}
        reservation={selected?.reservation}
        spaceName={selected?.spaceName}
        spaceType={spaceType}
        onClose={() => setSelected(null)}
      />

      <ManageSpacesModal
        open={manageOpen}
        spaceType={spaceType}
        spaces={spaces}
        text={text}
        editing={editing}
        onEdit={setEditing}
        onClose={() => { setManageOpen(false); setEditing(null); }}
        onSave={saveSpace}
        onDelete={removeSpace}
      />
    </>
  );
}

function ManageSpacesModal({ open, spaceType, spaces, text, editing, onEdit, onClose, onSave, onDelete }) {
  const [formOpen, setFormOpen] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true">
      <div className="grid max-h-[85vh] w-full max-w-lg grid-rows-[auto_1fr] rounded-lg bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">{text.manage}</h2>
          <Button variant="ghost" onClick={onClose} aria-label="Fechar">✕</Button>
        </div>
        <div className="overflow-y-auto p-5">
          <Button className="mb-4" onClick={() => { onEdit(null); setFormOpen(true); }}>
            + Adicionar {text.entity}
          </Button>
          <ul className="grid gap-2">
            {spaces.map((s) => (
              <li key={s.id} className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-sm">
                <span className="font-medium text-slate-800">{spaceType === 'ROOM' ? s.name : s.identifier}</span>
                <span className="flex gap-2">
                  <Button variant="secondary" onClick={() => { onEdit(s); setFormOpen(true); }}>Editar</Button>
                  <Button variant="danger" onClick={() => onDelete(s.id)}>Excluir</Button>
                </span>
              </li>
            ))}
            {spaces.length === 0 && <p className="text-sm text-slate-500">Nenhum item cadastrado.</p>}
          </ul>
        </div>
      </div>

      <CRUDModal
        open={formOpen}
        title={editing ? `Editar ${text.entity}` : `Novo ${text.entity}`}
        type={spaceType}
        initial={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={async (data) => { await onSave(data); setFormOpen(false); }}
      />
    </div>
  );
}
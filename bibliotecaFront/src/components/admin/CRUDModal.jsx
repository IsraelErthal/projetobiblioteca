import { useForm } from 'react-hook-form';
import Button from '../common/Button';
import Input from '../common/Input';
import Modal from '../common/Modal';

export default function CRUDModal({ open, title, type, initial, onClose, onSubmit }) {
  const { register, handleSubmit } = useForm({ values: initial || { status: 'AVAILABLE' } });
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        {type === 'ROOM' ? (
          <>
            <Input label="Nome" {...register('name')} />
            <Input label="Capacidade" type="number" max="5" {...register('capacity')} />
            <Input label="Descrição" {...register('description')} />
          </>
        ) : (
          <>
            <Input label="Identificador" {...register('identifier')} />
            <Input label="Localização" {...register('location')} />
          </>
        )}
        <label className="grid gap-1 text-sm font-medium text-slate-700">Status<select className="rounded-xl border-slate-300" {...register('status')}><option value="AVAILABLE">Disponível</option><option value="UNAVAILABLE">Indisponível</option></select></label>
        <Button>Salvar</Button>
      </form>
    </Modal>
  );
}

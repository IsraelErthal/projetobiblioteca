import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { z } from 'zod';
import { register as registerUser } from '../api/auth';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import { isValidCpf, maskCpf, maskPhone, onlyDigits } from '../utils/validators';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  cpf: z.string().refine(isValidCpf, 'CPF invalido'),
  phone: z.string().optional(),
  company: z.string().optional(),
  studentGuardian: z.boolean().optional(),
  address: z.string().optional(),
  password: z.string().min(8),
  confirmPassword: z.string(),
  institution: z.enum(['SESI', 'SENAI']),
  type: z.enum(['ALUNO', 'COLABORADOR', 'OUTRO'])
}).refine((data) => data.password === data.confirmPassword, { path: ['confirmPassword'], message: 'Senhas diferentes' })
  .refine((data) => data.type !== 'OUTRO' || (data.address && data.address.trim().length >= 5), { path: ['address'], message: 'Endereço obrigatório' });

export default function Register() {
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { institution: 'SENAI', type: 'ALUNO', studentGuardian: false } });
  const navigate = useNavigate();
  const type = watch('type');
  const submit = async ({ confirmPassword, ...data }) => {
    try {
      await registerUser({ ...data, cpf: onlyDigits(data.cpf), phone: onlyDigits(data.phone) });
      toast.success('Cadastro criado.');
      navigate('/login');
    } catch {
      toast.error('Não foi possível cadastrar.');
    }
  };
  return <div className="grid min-h-screen place-items-center bg-surface p-4"><Card className="w-full max-w-2xl rounded-2xl"><h1 className="mb-5 text-2xl font-bold text-primary">Cadastro</h1><form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(submit)}><Input label="Nome" error={errors.name?.message} {...register('name')} /><Input label="E-mail" error={errors.email?.message} {...register('email')} /><Input label="CPF" error={errors.cpf?.message} {...register('cpf', { onChange: (e) => setValue('cpf', maskCpf(e.target.value)) })} /><Input label="Telefone" {...register('phone', { onChange: (e) => setValue('phone', maskPhone(e.target.value)) })} /><Input label="Senha" type="password" error={errors.password?.message} {...register('password')} /><Input label="Confirmar senha" type="password" error={errors.confirmPassword?.message} {...register('confirmPassword')} /><label className="grid gap-1 text-sm font-medium text-slate-700">Instituição<select className="rounded-xl border-slate-300" {...register('institution')}><option>SESI</option><option>SENAI</option></select></label><label className="grid gap-1 text-sm font-medium text-slate-700">Tipo<select className="rounded-xl border-slate-300" {...register('type')}><option>ALUNO</option><option>COLABORADOR</option><option>OUTRO</option></select></label>{type === 'OUTRO' && <><Input label="Empresa (opcional)" {...register('company')} /><label className="grid gap-1 text-sm font-medium text-slate-700">Responsável de aluno<select className="rounded-xl border-slate-300" {...register('studentGuardian', { setValueAs: (value) => value === 'true' })}><option value="false">Não</option><option value="true">Sim</option></select></label><Input label="Endereço" error={errors.address?.message} className="sm:col-span-2" {...register('address')} /></>}<Button className="sm:col-span-2">Cadastrar</Button><Link to="/login" className="text-sm font-medium text-primary sm:col-span-2">Voltar para login</Link></form></Card></div>;
}

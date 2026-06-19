import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { listUsers } from '../../api/users';
import Card from '../../components/common/Card';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import { asArray } from '../../utils/apiData';

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const enabled = search.trim().length >= 2;
  const users = useQuery({
    queryKey: ['users', search],
    queryFn: () => listUsers({ search: search.trim(), size: 10 }),
    enabled
  });
  const data = asArray(users.data);

  return <><Header title="Usuários" /><div className="grid gap-4 p-4 sm:p-6"><Card className="grid gap-3"><div className="relative"><Search className="pointer-events-none absolute left-3 top-9 text-slate-400" size={18} /><Input label="Buscar usuário" placeholder="Nome ou CPF" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" /></div><p className="text-xs text-slate-500">Digite pelo menos 2 caracteres para buscar por nome ou CPF.</p></Card>{enabled && <Card className="overflow-hidden p-0">{users.isError && <div className="p-4 text-sm text-status-reserved">Não foi possível buscar usuários.</div>}<div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-4 py-3">Nome</th><th className="px-4 py-3">CPF</th><th className="px-4 py-3">E-mail</th><th className="px-4 py-3">Telefone</th><th className="px-4 py-3">Tipo</th></tr></thead><tbody>{data.map((u) => <tr key={u.id} className="border-t border-slate-100"><td className="px-4 py-3 font-medium text-slate-900">{u.name}</td><td className="px-4 py-3">{u.cpf}</td><td className="px-4 py-3">{u.email}</td><td className="px-4 py-3">{u.phone || '-'}</td><td className="px-4 py-3">{u.type}</td></tr>)}{!users.isLoading && data.length === 0 && <tr><td className="px-4 py-8 text-center text-slate-500" colSpan={5}>Nenhum usuário encontrado.</td></tr>}</tbody></table></div></Card>}</div></>;
}

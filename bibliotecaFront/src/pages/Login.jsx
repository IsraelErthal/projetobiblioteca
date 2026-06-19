import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { register, handleSubmit } = useForm();
  const auth = useAuth();
  const navigate = useNavigate();
  const submit = async (data) => {
    try {
      await auth.login(data);
      navigate('/');
    } catch {
      toast.error('Credenciais invalidas.');
    }
  };
  return <div className="grid min-h-screen place-items-center bg-surface p-4"><Card className="w-full max-w-md"><h1 className="mb-5 text-2xl font-bold text-primary">Biblioteca SESI/SENAI</h1><form className="grid gap-4" onSubmit={handleSubmit(submit)}><Input label="E-mail" type="email" {...register('email')} /><Input label="Senha" type="password" {...register('password')} /><Button>Entrar</Button><Link className="text-center text-sm text-primary" to="/register">Criar cadastro</Link></form></Card></div>;
}

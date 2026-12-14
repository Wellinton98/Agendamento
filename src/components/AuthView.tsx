import { useState } from 'react';
import { api } from '../lib/api.ts';

interface AuthViewProps {
  onAuthenticated: () => void;
}

export function AuthView({ onAuthenticated }: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [businessName, setBusinessName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [telephone, setTelephone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'register') {
        await api.registerBusiness({
          negocio_nome: businessName,
          nome: name,
          email,
          senha: password,
          telefone: telephone,
          endereco: address,
        });
      } else {
        await api.login(email, password);
      }
      onAuthenticated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível autenticar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <section className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-7">
        <div className="text-center mb-7">
          <div className="text-2xl font-bold text-slate-900">AgendaFácil</div>
          <p className="text-sm text-slate-500 mt-2">
            {mode === 'login' ? 'Entre no painel da sua barbearia.' : 'Crie a conta do seu estabelecimento.'}
          </p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          {mode === 'register' && (
            <>
              <label className="block text-sm font-medium text-slate-700">
                Nome da barbearia
                <input required minLength={2} value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Seu nome
                <input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Telefone
                <input value={telephone} onChange={(e) => setTelephone(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Endereço
                <input value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
              </label>
            </>
          )}
          <label className="block text-sm font-medium text-slate-700">
            E-mail
            <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Senha
            <input required minLength={10} maxLength={128} type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
            {mode === 'register' && <span className="text-xs text-slate-500">Use pelo menos 10 caracteres.</span>}
          </label>
          {error && <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{error}</p>}
          <button disabled={loading} className="w-full rounded-lg bg-slate-900 text-white font-semibold py-3 disabled:opacity-50">
            {loading ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Criar minha barbearia'}
          </button>
        </form>
        <button type="button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }} className="w-full mt-5 text-sm font-medium text-teal-700 hover:text-teal-900">
          {mode === 'login' ? 'Ainda não tem conta? Cadastre sua barbearia' : 'Já tem conta? Entrar'}
        </button>
      </section>
    </main>
  );
}

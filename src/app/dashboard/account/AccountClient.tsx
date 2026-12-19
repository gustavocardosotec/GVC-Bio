'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AccountClient() {
  const [providers, setProviders] = useState<string[]>([]);
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  async function load() {
    const { data } = await createClient().auth.getUserIdentities();
    setProviders((data?.identities ?? []).map((i) => i.provider));
  }
  useEffect(() => { void load(); }, []);

  async function linkGoogle() {
    setErr('');
    const { error } = await createClient().auth.linkIdentity({
      provider: 'google',
      options: { redirectTo: `${location.origin}/auth/callback?next=/dashboard/account` },
    });
    if (error) setErr('Não foi possível vincular o Google.');
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setErr(''); setMsg('');
    const { error } = await createClient().auth.updateUser({ password });
    if (error) setErr('Use uma senha com pelo menos 8 caracteres.');
    else { setMsg('Senha salva.'); setPassword(''); void load(); }
  }

  const hasGoogle = providers.includes('google');
  const hasEmail = providers.includes('email');

  return (
    <div className="panel stack">
      <h2>Formas de entrar</h2>
      <div className="row">
        <span className={`pill ${hasEmail ? 'live' : ''}`}>E-mail e senha: {hasEmail ? 'ativo' : 'não definido'}</span>
        <span className={`pill ${hasGoogle ? 'live' : ''}`}>Google: {hasGoogle ? 'vinculado' : 'não vinculado'}</span>
      </div>
      {!hasGoogle ? <button className="btn" onClick={linkGoogle}>Vincular Google</button> : null}
      <form className="stack" onSubmit={savePassword}>
        <label className="f">{hasEmail ? 'Nova senha' : 'Definir senha'}
          <input type="password" minLength={8} required autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button className="btn primary">Salvar senha</button>
      </form>
      {err ? <p className="err" role="alert">{err}</p> : null}
      {msg ? <p className="ok" role="status">{msg}</p> : null}
    </div>
  );
}

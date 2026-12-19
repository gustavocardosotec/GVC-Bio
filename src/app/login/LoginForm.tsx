'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function LoginForm({ next, initialError }: { next: string; initialError: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState(initialError);
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  async function google() {
    setErr('');
    const sb = createClient();
    const { error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    if (error) setErr('Não foi possível entrar com o Google.');
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr(''); setInfo('');
    const sb = createClient();
    if (mode === 'in') {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) setErr('E-mail ou senha incorretos.');
      else { router.push(next); router.refresh(); }
    } else {
      const { data, error } = await sb.auth.signUp({
        email, password,
        options: { emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
      });
      if (error) setErr(error.message.includes('least') ? 'Use uma senha com pelo menos 8 caracteres.' : 'Não foi possível criar a conta.');
      else if (data.session) { router.push(next); router.refresh(); }
      else setInfo('Enviamos um link de confirmação para o seu e-mail. Abra-o para entrar.');
    }
    setBusy(false);
  }

  return (
    <div className="panel stack">
      <h1>{mode === 'in' ? 'Entrar' : 'Criar conta'}</h1>
      <button className="btn" type="button" onClick={google}>Continuar com Google</button>
      <p className="muted" style={{ margin: 0 }}>ou use e-mail e senha</p>
      <form className="stack" onSubmit={submit}>
        <label className="f">E-mail
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="f">Senha
          <input type={show ? 'text' : 'password'} required minLength={8} autoComplete={mode === 'in' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <label className="check"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Mostrar senha</label>
        {err ? <p className="err" role="alert">{err}</p> : null}
        {info ? <p className="ok" role="status">{info}</p> : null}
        <button className="btn primary" disabled={busy}>{mode === 'in' ? 'Entrar' : 'Criar conta'}</button>
      </form>
      <button className="btn sm" type="button" onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setErr(''); setInfo(''); }}>
        {mode === 'in' ? 'Ainda não tenho conta' : 'Já tenho conta'}
      </button>
    </div>
  );
}

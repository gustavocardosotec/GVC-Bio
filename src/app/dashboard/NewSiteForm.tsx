'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { MAX_SITES } from '@/lib/env';

export default function NewSiteForm({ count, userId }: { count: number; userId: string }) {
  const router = useRouter();
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const full = count >= MAX_SITES;

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr('');
    const clean = slug.trim().toLowerCase();
    const { error } = await createClient().from('sites').insert({ owner_id: userId, slug: clean, title: title.trim() });
    if (!error) { router.push(`/${clean}/admin`); return; }
    if (error.message.includes('SITE_LIMIT_REACHED')) setErr('Você já usa 3 de 3 sites.');
    else if (error.code === '23505') setErr('Esse endereço já está em uso.');
    else if (error.code === '23514') setErr('Endereço inválido ou reservado. Use de 3 a 30 letras minúsculas, números ou hífen.');
    else setErr('Não foi possível criar o site.');
    setBusy(false);
  }

  return (
    <form className="panel stack" onSubmit={create}>
      <h2>Criar site</h2>
      {full ? <p className="muted">Limite de 3 sites atingido. Exclua um site para criar outro.</p> : null}
      <label className="f">Endereço
        <input required disabled={full} value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="meu-nome" pattern="[A-Za-z0-9\-]{3,30}" />
      </label>
      <label className="f">Título
        <input disabled={full} maxLength={80} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Como aparece no topo da página" />
      </label>
      {err ? <p className="err" role="alert">{err}</p> : null}
      <button className="btn primary" disabled={full || busy}>Criar site</button>
    </form>
  );
}

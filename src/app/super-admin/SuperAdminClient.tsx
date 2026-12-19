'use client';
import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import type { Site } from '@/lib/types';

const sb = createClient();

export default function SuperAdminClient({ initial, emails }: { initial: Site[]; emails: Record<string, string> }) {
  const [sites, setSites] = useState(initial);
  const [err, setErr] = useState('');

  async function patch(id: string, values: Partial<Site>) {
    setErr('');
    const { data, error } = await sb.from('sites').update(values).eq('id', id).select().single();
    if (error) setErr('Não foi possível salvar.');
    else setSites((l) => l.map((s) => (s.id === id ? (data as Site) : s)));
  }

  return (
    <div className="panel stack">
      <h2>Sites</h2>
      {err ? <p className="err" role="alert">{err}</p> : null}
      <div className="scroll">
        <table>
          <thead><tr><th>Site</th><th>Dono</th><th>Publicado</th><th>Marca d&apos;água</th><th>Domínio</th></tr></thead>
          <tbody>
            {sites.map((s) => (
              <tr key={s.id}>
                <td><Link href={`/${s.slug}/admin`}>/{s.slug}</Link></td>
                <td>{emails[s.owner_id] || s.owner_id.slice(0, 8)}</td>
                <td><input type="checkbox" aria-label={`Publicado ${s.slug}`} checked={s.published} onChange={(e) => patch(s.id, { published: e.target.checked })} /></td>
                <td><input type="checkbox" aria-label={`Marca d'água ${s.slug}`} checked={s.show_watermark} onChange={(e) => patch(s.id, { show_watermark: e.target.checked })} /></td>
                <td>
                  {s.custom_domain ? (
                    <div className="stack" style={{ gap: 4 }}>
                      <span>{s.custom_domain}</span>
                      <select aria-label={`Status do domínio ${s.slug}`} value={s.custom_domain_status} onChange={(e) => patch(s.id, { custom_domain_status: e.target.value as Site['custom_domain_status'] })}>
                        <option value="pending">pending</option>
                        <option value="active">active</option>
                      </select>
                    </div>
                  ) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

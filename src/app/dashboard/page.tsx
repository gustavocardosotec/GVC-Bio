import Link from 'next/link';
import Brand from '@/components/Brand';
import { isSuperAdmin, requireUser } from '@/lib/auth';
import { MAX_SITES } from '@/lib/env';
import type { Site } from '@/lib/types';
import NewSiteForm from './NewSiteForm';

export const metadata = { title: 'Painel', robots: { index: false, follow: false } };

export default async function Dashboard() {
  const { supabase, user } = await requireUser('/dashboard');
  const [{ data }, superAdmin] = await Promise.all([
    supabase.from('sites').select('*').eq('owner_id', user.id).order('created_at'),
    isSuperAdmin(supabase),
  ]);
  const sites = (data ?? []) as Site[];
  return (
    <div className="wrap">
      <div className="top">
        <Brand />
        <div className="nav">
          <Link className="btn sm" href="/dashboard/account">Conta</Link>
          {superAdmin ? <Link className="btn sm" href="/super-admin">Super admin</Link> : null}
          <form action="/auth/signout" method="post"><button className="btn sm">Sair</button></form>
        </div>
      </div>

      <div className="panel stack">
        <div className="row between">
          <h2 style={{ margin: 0 }}>Seus sites</h2>
          <span className="pill">{sites.length}/{MAX_SITES}</span>
        </div>
        <div className="meter" aria-hidden="true"><i style={{ width: `${(sites.length / MAX_SITES) * 100}%` }} /></div>
        {sites.length === 0 ? <p className="muted">Você ainda não tem nenhum site. Crie o primeiro abaixo.</p> : null}
        <div>
          {sites.map((s) => (
            <div className="siteitem" key={s.id}>
              <div>
                <strong>{s.title || s.slug}</strong>
                <div className="muted">/{s.slug} · <span className={`pill ${s.published ? 'live' : ''}`}>{s.published ? 'Publicado' : 'Rascunho'}</span></div>
              </div>
              <div className="row">
                {s.published ? <Link className="btn sm" href={`/${s.slug}`}>Ver</Link> : null}
                <Link className="btn sm primary" href={`/${s.slug}/admin`}>Editar</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <NewSiteForm count={sites.length} userId={user.id} />
    </div>
  );
}

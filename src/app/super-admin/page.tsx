import { notFound } from 'next/navigation';
import Link from 'next/link';
import Brand from '@/components/Brand';
import { isSuperAdmin, requireUser } from '@/lib/auth';
import type { Site } from '@/lib/types';
import SuperAdminClient from './SuperAdminClient';

export const metadata = { title: 'Super admin', robots: { index: false, follow: false } };

export default async function SuperAdmin() {
  const { supabase } = await requireUser('/super-admin');
  if (!(await isSuperAdmin(supabase))) notFound();
  const [{ data: sites }, { data: profiles }] = await Promise.all([
    supabase.from('sites').select('*').order('created_at', { ascending: false }),
    supabase.from('profiles').select('id,email'),
  ]);
  const emails = Object.fromEntries((profiles ?? []).map((p) => [p.id as string, (p.email as string | null) ?? '']));
  return (
    <div className="wrap" style={{ maxWidth: 1000 }}>
      <div className="top"><Brand /><Link className="btn sm" href="/dashboard">Painel</Link></div>
      <div className="panel stack">
        <h2>Visão geral</h2>
        <div className="row"><span className="pill">{profiles?.length ?? 0} contas</span><span className="pill">{sites?.length ?? 0} sites</span></div>
      </div>
      <SuperAdminClient initial={(sites ?? []) as Site[]} emails={emails} />
    </div>
  );
}

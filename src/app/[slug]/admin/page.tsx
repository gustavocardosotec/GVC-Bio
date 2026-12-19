import Link from 'next/link';
import { notFound } from 'next/navigation';
import Brand from '@/components/Brand';
import { isSuperAdmin, requireUser } from '@/lib/auth';
import type { Block, Site } from '@/lib/types';
import Editor from './Editor';

export const metadata = { title: 'Editar site', robots: { index: false, follow: false } };

export default async function SiteAdmin({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { supabase, user } = await requireUser(`/${slug}/admin`);
  const { data } = await supabase.from('sites').select('*').eq('slug', slug.toLowerCase()).maybeSingle();
  if (!data) notFound();
  const site = data as Site;
  const superAdmin = await isSuperAdmin(supabase);
  // Além da RLS: só o dono ou o super admin editam
  if (site.owner_id !== user.id && !superAdmin) notFound();
  const { data: blocks } = await supabase.from('blocks').select('*').eq('site_id', site.id).order('sort_order');
  return (
    <div className="wrap">
      <div className="top"><Brand /><Link className="btn sm" href="/dashboard">Painel</Link></div>
      <Editor site={site} initialBlocks={(blocks ?? []) as Block[]} isSuper={superAdmin} />
    </div>
  );
}

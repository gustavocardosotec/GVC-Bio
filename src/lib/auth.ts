import { redirect } from 'next/navigation';
import { createClient } from './supabase/server';

export async function requireUser(next: string) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser(); // valida o token no servidor
  if (!data.user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return { supabase, user: data.user };
}

export async function isSuperAdmin(supabase: Awaited<ReturnType<typeof createClient>>) {
  const { data } = await supabase.rpc('is_super_admin');
  return data === true;
}

import { redirect } from 'next/navigation';
import Brand from '@/components/Brand';
import { createClient } from '@/lib/supabase/server';
import LoginForm from './LoginForm';

export const metadata = { title: 'Entrar', robots: { index: false, follow: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const dest = next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
  if (data.user) redirect(dest);
  return (
    <div className="wrap">
      <div className="top"><Brand /></div>
      <LoginForm next={dest} initialError={error ? 'Não foi possível entrar. Tente de novo.' : ''} />
    </div>
  );
}

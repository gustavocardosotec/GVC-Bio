import Link from 'next/link';
import Brand from '@/components/Brand';
import { requireUser } from '@/lib/auth';
import AccountClient from './AccountClient';

export const metadata = { title: 'Conta', robots: { index: false, follow: false } };

export default async function Account() {
  const { user } = await requireUser('/dashboard/account');
  return (
    <div className="wrap">
      <div className="top"><Brand /><Link className="btn sm" href="/dashboard">Painel</Link></div>
      <div className="panel stack">
        <h2>Conta</h2>
        <p className="muted" style={{ margin: 0 }}>{user.email}</p>
      </div>
      <AccountClient />
    </div>
  );
}

import Link from 'next/link';

export const metadata = { title: 'Página não encontrada', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="panel stack">
        <h1>Página não encontrada</h1>
        <p className="muted">O endereço não existe ou a página ainda não foi publicada.</p>
        <Link className="btn primary" href="/">Voltar ao início</Link>
      </div>
    </div>
  );
}

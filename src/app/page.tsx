import Link from 'next/link';
import Brand from '@/components/Brand';

export default function Home() {
  return (
    <div className="hero">
      <div className="inner">
        <div className="top-row"><Brand onDark /></div>
        <div className="stack" style={{ gap: 22 }}>
          <h1>Seus links numa página só sua.</h1>
          <p>Crie até 3 páginas, monte com botões, imagens e contato direto, e publique no seu endereço ou no seu domínio.</p>
          <div className="cta">
            <Link className="btn primary" href="/login">Criar minha página</Link>
            <Link className="btn" href="/login">Entrar</Link>
          </div>
        </div>
        <div className="win" aria-hidden="true">
          <div className="bar"><i /><i /><i /></div>
          <div className="body">
            <div className="av" />
            <strong>Seu nome</strong>
            <div className="l s">Chamar no WhatsApp</div>
            <div className="l">Meu portfólio</div>
            <div className="l">Agende um horário</div>
          </div>
        </div>
      </div>
    </div>
  );
}

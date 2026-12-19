import logoDark from '@assets/logo-dark.png';
import logoLight from '@assets/logo-light.png';
import { contactHref, safeUrl } from '@/lib/blocks';
import { APP_URL } from '@/lib/env';
import type { Block, Site } from '@/lib/types';

const REL = 'noopener noreferrer nofollow ugc';

function BlockView({ b }: { b: Block }) {
  const d = b.data;
  switch (b.type) {
    case 'link': {
      const href = safeUrl(d.url);
      return href ? <a className="lnk" href={href} target="_blank" rel={REL}>{d.label || href}</a> : null;
    }
    case 'image_card': {
      const img = safeUrl(d.image_url);
      if (!img) return null;
      const href = safeUrl(d.url);
      const inner = (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt={d.title || ''} loading="lazy" />
          {d.title ? <span>{d.title}</span> : null}
        </>
      );
      return href ? <a className="imgcard" href={href} target="_blank" rel={REL}>{inner}</a> : <div className="imgcard">{inner}</div>;
    }
    case 'contact': {
      const href = contactHref(d);
      return href ? <a className="lnk" href={href} target="_blank" rel={REL}>{d.label || (d.kind === 'email' ? 'Enviar e-mail' : 'Chamar no WhatsApp')}</a> : null;
    }
    case 'divider':
      return <div className="sep" role="separator">{d.label}</div>;
    case 'text':
      return <p className="txt">{d.text}</p>;
    default:
      return null;
  }
}

export default function SiteView({ site, blocks }: { site: Site; blocks: Block[] }) {
  const dark = site.theme === 'midnight';
  return (
    <main className="bio" data-theme={site.theme}>
      <div className="col">
        <header>
          {site.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="avatar" src={site.avatar_url} alt="" width={96} height={96} />
          ) : null}
          <h1>{site.title || site.slug}</h1>
          {site.bio ? <p className="bio-text">{site.bio}</p> : null}
        </header>
        <ul>
          {blocks.map((b) => {
            const el = <BlockView b={b} />;
            return <li key={b.id}>{el}</li>;
          })}
        </ul>
      </div>
      {site.show_watermark ? (
        <a className="mark" href={APP_URL} target="_blank" rel="noopener">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={(dark ? logoDark : logoLight).src} alt="" width={18} height={18} />
          Feito com GVC Bio · GVC Dev
        </a>
      ) : null}
    </main>
  );
}

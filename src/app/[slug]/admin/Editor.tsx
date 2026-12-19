'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { BLOCK_DEFAULTS, BLOCK_FIELDS, BLOCK_LABELS } from '@/lib/blocks';
import type { Block, BlockType, Site, Theme } from '@/lib/types';

const sb = createClient();
const TYPES = Object.keys(BLOCK_LABELS) as BlockType[];
const friendly = (m: string) => (m.includes('INVALID_BLOCK') ? m.split('INVALID_BLOCK: ')[1] ?? 'Dados inválidos.' : m.includes('BLOCK_LIMIT') ? 'Limite de 50 blocos.' : 'Não foi possível salvar.');

export default function Editor({ site: initial, initialBlocks, isSuper }: { site: Site; initialBlocks: Block[]; isSuper: boolean }) {
  const router = useRouter();
  const [site, setSite] = useState(initial);
  const [blocks, setBlocks] = useState(initialBlocks);
  const [newType, setNewType] = useState<BlockType>('link');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const flash = (m: string, e = false) => { setMsg(e ? '' : m); setErr(e ? m : ''); };

  async function saveSite() {
    const { data, error } = await sb.from('sites').update({
      title: site.title, bio: site.bio, avatar_url: site.avatar_url || null,
      theme: site.theme, published: site.published, custom_domain: site.custom_domain || null,
    }).eq('id', site.id).select().single();
    if (error) {
      flash(error.code === '23505' ? 'Esse domínio já está em uso.' : error.code === '23514' ? 'Confira o avatar (https://) e o domínio (ex.: meusite.com.br).' : 'Não foi possível salvar o site.', true);
    } else { setSite(data as Site); flash('Site salvo.'); }
  }

  async function reload() {
    const { data } = await sb.from('blocks').select('*').eq('site_id', site.id).order('sort_order');
    setBlocks((data ?? []) as Block[]);
  }

  async function addBlock() {
    const { error } = await sb.from('blocks').insert({ site_id: site.id, type: newType, data: BLOCK_DEFAULTS[newType] });
    if (error) flash(friendly(error.message), true); else { flash('Bloco adicionado.'); await reload(); }
  }

  async function saveBlock(b: Block) {
    const { error } = await sb.from('blocks').update({ data: b.data, is_visible: b.is_visible }).eq('id', b.id);
    if (error) flash(friendly(error.message), true); else flash('Bloco salvo.');
  }

  async function move(id: string, dir: -1 | 1) {
    const { error } = await sb.rpc('move_block', { p_block: id, p_dir: dir });
    if (error) flash('Não foi possível mover.', true); else await reload();
  }

  async function remove(id: string) {
    if (!confirm('Excluir este bloco?')) return;
    const { error } = await sb.from('blocks').delete().eq('id', id);
    if (error) flash('Não foi possível excluir.', true); else { flash('Bloco excluído.'); await reload(); }
  }

  async function removeSite() {
    if (!confirm('Excluir este site e todos os blocos? Não dá para desfazer.')) return;
    const { error } = await sb.from('sites').delete().eq('id', site.id);
    if (error) flash('Não foi possível excluir o site.', true); else { router.push('/dashboard'); router.refresh(); }
  }

  const setData = (id: string, key: string, value: string) =>
    setBlocks((l) => l.map((b) => (b.id === id ? { ...b, data: { ...b.data, [key]: value } } : b)));

  return (
    <>
      <div className="panel stack">
        <div className="row between">
          <h2 style={{ margin: 0 }}>/{site.slug}</h2>
          {site.published ? <Link className="btn sm" href={`/${site.slug}`}>Ver página</Link> : <span className="pill">Rascunho</span>}
        </div>
        <label className="f">Título<input maxLength={80} value={site.title} onChange={(e) => setSite({ ...site, title: e.target.value })} /></label>
        <label className="f">Bio<textarea maxLength={280} rows={3} value={site.bio} onChange={(e) => setSite({ ...site, bio: e.target.value })} /></label>
        <label className="f">Avatar (https://…)<input value={site.avatar_url ?? ''} onChange={(e) => setSite({ ...site, avatar_url: e.target.value })} /></label>
        <label className="f">Tema
          <select value={site.theme} onChange={(e) => setSite({ ...site, theme: e.target.value as Theme })}>
            <option value="midnight">Midnight (azul-noite)</option>
            <option value="paper">Paper (claro)</option>
            <option value="sol">Sol (amarelo)</option>
          </select>
        </label>
        <label className="f">Domínio próprio (opcional)
          <input value={site.custom_domain ?? ''} placeholder="meusite.com.br" onChange={(e) => setSite({ ...site, custom_domain: e.target.value.toLowerCase() })} />
        </label>
        {site.custom_domain ? <p className="muted" style={{ margin: 0 }}>Status do domínio: <strong>{site.custom_domain_status === 'active' ? 'ativo' : 'pendente'}</strong>. A GVC Dev ativa depois que o DNS estiver apontado.</p> : null}
        <label className="check"><input type="checkbox" checked={site.published} onChange={(e) => setSite({ ...site, published: e.target.checked })} /> Publicado</label>
        <p className="muted" style={{ margin: 0 }}>Marca d&apos;água da GVC Bio: {site.show_watermark ? 'ligada' : 'desligada'}{isSuper ? ' (altere em Super admin)' : ''}.</p>
        <button className="btn primary" onClick={saveSite}>Salvar site</button>
      </div>

      <div className="panel stack">
        <h2>Blocos</h2>
        {blocks.length === 0 ? <p className="muted">Nenhum bloco ainda. Adicione o primeiro abaixo.</p> : null}
        {blocks.map((b, i) => (
          <div key={b.id} className={`blockcard ${b.is_visible ? '' : 'hidden'}`}>
            <div className="blockhead">
              <span>{BLOCK_LABELS[b.type]}</span>
              <span className="row">
                <button className="btn sm" aria-label="Subir bloco" disabled={i === 0} onClick={() => move(b.id, -1)}>↑</button>
                <button className="btn sm" aria-label="Descer bloco" disabled={i === blocks.length - 1} onClick={() => move(b.id, 1)}>↓</button>
              </span>
            </div>
            {BLOCK_FIELDS[b.type].map((f) => (
              <label className="f" key={f.key}>{f.label}
                {f.kind === 'select' ? (
                  <select value={b.data[f.key] ?? ''} onChange={(e) => setData(b.id, f.key, e.target.value)}>
                    {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                ) : f.kind === 'textarea' ? (
                  <textarea rows={3} maxLength={f.max} value={b.data[f.key] ?? ''} onChange={(e) => setData(b.id, f.key, e.target.value)} />
                ) : (
                  <input maxLength={f.max} placeholder={f.placeholder} value={b.data[f.key] ?? ''} onChange={(e) => setData(b.id, f.key, e.target.value)} />
                )}
              </label>
            ))}
            <label className="check">
              <input type="checkbox" checked={b.is_visible} onChange={(e) => setBlocks((l) => l.map((x) => (x.id === b.id ? { ...x, is_visible: e.target.checked } : x)))} /> Visível
            </label>
            <div className="row">
              <button className="btn sm primary" onClick={() => saveBlock(b)}>Salvar bloco</button>
              <button className="btn sm danger" onClick={() => remove(b.id)}>Excluir</button>
            </div>
          </div>
        ))}
        <div className="row">
          <select aria-label="Tipo de bloco" value={newType} onChange={(e) => setNewType(e.target.value as BlockType)} style={{ width: 'auto', flex: 1 }}>
            {TYPES.map((t) => <option key={t} value={t}>{BLOCK_LABELS[t]}</option>)}
          </select>
          <button className="btn" onClick={addBlock}>Adicionar bloco</button>
        </div>
      </div>

      {err ? <p className="err" role="alert">{err}</p> : null}
      {msg ? <p className="ok" role="status">{msg}</p> : null}
      <button className="btn danger" onClick={removeSite}>Excluir site</button>
    </>
  );
}

import type { BlockType } from './types';

export const BLOCK_LABELS: Record<BlockType, string> = {
  link: 'Link ou botão',
  image_card: 'Card de imagem',
  contact: 'Contato direto',
  divider: 'Separador',
  text: 'Texto curto',
};

export interface FieldDef {
  key: string;
  label: string;
  kind?: 'text' | 'textarea' | 'select';
  options?: { value: string; label: string }[];
  max: number;
  placeholder?: string;
}

export const BLOCK_FIELDS: Record<BlockType, FieldDef[]> = {
  link: [
    { key: 'label', label: 'Texto do botão', max: 60 },
    { key: 'url', label: 'Endereço (https://…)', max: 500, placeholder: 'https://' },
  ],
  image_card: [
    { key: 'image_url', label: 'Imagem (https://…)', max: 500, placeholder: 'https://' },
    { key: 'title', label: 'Título', max: 80 },
    { key: 'url', label: 'Endereço ao tocar (opcional)', max: 500, placeholder: 'https://' },
  ],
  contact: [
    {
      key: 'kind',
      label: 'Tipo',
      kind: 'select',
      max: 10,
      options: [
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'email', label: 'E-mail' },
      ],
    },
    { key: 'value', label: 'Número com DDI e DDD (só dígitos) ou e-mail', max: 120 },
    { key: 'label', label: 'Texto do botão', max: 60 },
    { key: 'message', label: 'Mensagem inicial (WhatsApp, opcional)', max: 200 },
  ],
  divider: [{ key: 'label', label: 'Título da seção (opcional)', max: 60 }],
  text: [{ key: 'text', label: 'Texto', kind: 'textarea', max: 400 }],
};

export const BLOCK_DEFAULTS: Record<BlockType, Record<string, string>> = {
  link: { label: 'Meu link', url: 'https://' },
  image_card: { image_url: 'https://', title: 'Título do card', url: '' },
  contact: { kind: 'whatsapp', value: '', label: 'Chamar no WhatsApp', message: '' },
  divider: { label: '' },
  text: { text: 'Escreva algo curto.' },
};

export function safeUrl(u: unknown): string | null {
  if (typeof u !== 'string') return null;
  try {
    const url = new URL(u.trim());
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : null;
  } catch {
    return null;
  }
}

export function contactHref(data: Record<string, string>): string | null {
  const v = (data.value ?? '').trim();
  if (data.kind === 'whatsapp' && /^[0-9]{8,15}$/.test(v)) {
    const msg = data.message ? `?text=${encodeURIComponent(data.message)}` : '';
    return `https://wa.me/${v}${msg}`;
  }
  if (data.kind === 'email' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return `mailto:${v}`;
  return null;
}

import { cache } from 'react';
import type { Metadata } from 'next';
import ogImage from '@assets/mobile-logo.png';
import { APP_URL } from './env';
import { createClient } from './supabase/server';
import type { Block, Site } from './types';

export interface PublicSite {
  site: Site;
  blocks: Block[];
}

async function load(column: 'slug' | 'custom_domain', value: string): Promise<PublicSite | null> {
  const supabase = await createClient();
  let q = supabase.from('sites').select('*').eq(column, value).eq('published', true);
  if (column === 'custom_domain') q = q.eq('custom_domain_status', 'active');
  const { data: site } = await q.maybeSingle();
  if (!site) return null;
  const { data: blocks } = await supabase
    .from('blocks')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_visible', true)
    .order('sort_order');
  return { site: site as Site, blocks: (blocks ?? []) as Block[] };
}

export const getPublicSiteBySlug = cache((slug: string) => load('slug', slug.toLowerCase()));
export const getPublicSiteByHost = cache((host: string) => load('custom_domain', host.toLowerCase()));

export function canonicalFor(site: Site): string {
  return site.custom_domain && site.custom_domain_status === 'active'
    ? `https://${site.custom_domain}`
    : `${APP_URL}/${site.slug}`;
}

export function metadataFor(site: Site): Metadata {
  const title = site.title || site.slug;
  const description = site.bio || `${title} na GVC Bio`;
  const url = canonicalFor(site);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: 'GVC Bio',
      images: [{ url: site.avatar_url ?? `${APP_URL}${ogImage.src}` }],
    },
    twitter: { card: 'summary', title, description, images: [site.avatar_url ?? `${APP_URL}${ogImage.src}`] },
  };
}

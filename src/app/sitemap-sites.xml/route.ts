import { createClient } from '@supabase/supabase-js';
import { APP_URL, SUPABASE_KEY, SUPABASE_URL } from '@/lib/env';

export const revalidate = 3600;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  const { data } = await supabase
    .from('sites')
    .select('slug,updated_at,custom_domain,custom_domain_status')
    .eq('published', true)
    .order('updated_at', { ascending: false })
    .limit(5000);

  // Sites com domínio ativo têm canonical próprio: ficam fora deste sitemap.
  const urls = (data ?? [])
    .filter((s) => !(s.custom_domain && s.custom_domain_status === 'active'))
    .map((s) => `  <url><loc>${esc(`${APP_URL}/${s.slug}`)}</loc><lastmod>${new Date(s.updated_at).toISOString()}</lastmod></url>`);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${esc(APP_URL)}/</loc></url>\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

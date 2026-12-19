import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteView from '@/components/SiteView';
import { getPublicSiteBySlug, metadataFor } from '@/lib/sites';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPublicSiteBySlug(slug);
  return data ? metadataFor(data.site) : { title: 'Página não encontrada', robots: { index: false } };
}

export default async function PublicSite({ params }: Props) {
  const { slug } = await params;
  const data = await getPublicSiteBySlug(slug);
  if (!data) notFound();
  return <SiteView site={data.site} blocks={data.blocks} />;
}

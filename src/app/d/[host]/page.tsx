import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteView from '@/components/SiteView';
import { getPublicSiteByHost, metadataFor } from '@/lib/sites';

type Props = { params: Promise<{ host: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { host } = await params;
  const data = await getPublicSiteByHost(decodeURIComponent(host));
  return data ? metadataFor(data.site) : { title: 'Domínio não configurado', robots: { index: false } };
}

export default async function CustomDomainSite({ params }: Props) {
  const { host } = await params;
  const data = await getPublicSiteByHost(decodeURIComponent(host));
  if (!data) notFound();
  return <SiteView site={data.site} blocks={data.blocks} />;
}

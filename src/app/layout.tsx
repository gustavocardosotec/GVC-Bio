import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import favicon from '@assets/favicon.svg';
import faviconPng from '@assets/favicon.png';
import appleIcon from '@assets/apple-touch-icon.png';
import { APP_URL } from '@/lib/env';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--f-display', weight: ['600', '800'] });
const body = Instrument_Sans({ subsets: ['latin'], variable: '--f-body' });

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: { default: 'GVC Bio', template: '%s · GVC Bio' },
  description: 'Crie sua página de links em minutos. Feita para o celular, publicada no seu endereço.',
  applicationName: 'GVC Bio',
  authors: [{ name: 'GVC Dev' }],
  icons: {
    icon: [
      { url: favicon.src, type: 'image/svg+xml' },
      { url: faviconPng.src, type: 'image/png', sizes: '64x64' },
    ],
    apple: [{ url: appleIcon.src, sizes: '180x180', type: 'image/png' }],
  },
  openGraph: { siteName: 'GVC Bio', type: 'website', locale: 'pt_BR' },
};

export const viewport: Viewport = { themeColor: '#0f1b33', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

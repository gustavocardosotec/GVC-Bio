import type { MetadataRoute } from 'next';
import icon192 from '@assets/icon-192.png';
import icon512 from '@assets/icon-512.png';
import maskable from '@assets/icon-maskable-512.png';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'GVC Bio',
    short_name: 'GVC Bio',
    description: 'Páginas de links por GVC Dev',
    start_url: '/dashboard',
    display: 'standalone',
    background_color: '#0f1b33',
    theme_color: '#0f1b33',
    icons: [
      { src: icon192.src, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: icon512.src, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: maskable.src, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}

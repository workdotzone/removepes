import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'RemovePest — Pest Control Mumbai',
    short_name: 'RemovePest',
    description: 'Book pest control in Mumbai, Thane & Navi Mumbai. 24/7 service, free inspection.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#172554',
    lang: 'en-IN',
    categories: ['business', 'lifestyle', 'utilities'],
    icons: [
      { src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
      { src: '/images/logo.png', sizes: 'any', type: 'image/png' },
    ],
    shortcuts: [
      { name: 'Call now', url: '/contact', description: 'Call or WhatsApp RemovePest' },
      { name: 'All services', url: '/services' },
      { name: 'Service areas', url: '/locations' },
    ],
  };
}

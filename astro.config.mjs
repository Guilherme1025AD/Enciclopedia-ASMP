
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Asahi SMP',
      logo: {
  src: './src/assets/asahi-logo.png',
  alt: 'ASAHI',},

  tableOfContents: false,
  title: 'Asahi SMP',
  defaultLocale: 'root',
  favicon: '/asahi-logo.png',
  locales: {
    root: {
      label: 'Português',
      lang: 'pt-BR',
    },
  },
  logo: {
    src: './src/assets/asahi-logo.png',
    alt: 'ASAHI',
  },
  // ... restante da sua config (sidebar, customCss, tableOfContents)
 sidebar: [
  {
    label: 'Pessoas',
    items: [{ autogenerate: { directory: 'pessoas' } }],
  },
  {
    label: 'Países',
    items: [{ autogenerate: { directory: 'paises' } }],
  },
  {
    label: 'Guerras',
    items: [{ autogenerate: { directory: 'guerras' } }],
  },
  {
    label: 'Tratados',
    items: [{ autogenerate: { directory: 'tratados' } }],
  },
],

      customCss: ['./src/styles/custom.css'],
    }),
  ],
});

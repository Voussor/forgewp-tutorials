import { defineConfig } from '@forgewp/compiler/define-config';
import { siteOptions } from './cms/site-options';
import { themeMods } from './cms/theme-mods';
// import seoPlugin from '@forgewp/plugin-seo';

export default defineConfig({
  name: 'My First Theme',
  slug: 'my-first-theme',
  version: '0.10.0',
  description:
    'A premium block-theme built with React, Tailwind CSS, and ForgeWP.',
  textDomain: 'my-first-theme',
  configVersion: 1,
  options: siteOptions,
  themeMods: themeMods,
  favicon: '/favicon.svg',
  postTypes: {
    project: {
      icon: 'dashicons-portfolio',
      rewrite: { slug: 'projects' },
    },
  },
  // plugins: [
  //   seoPlugin({
  //     sitemaps: {
  //       postTypes: ['post', 'page'],
  //       taxonomies: ['category', 'post_tag']
  //     },
  //     plugins: {
  //       yoast: true,
  //       rankMath: true
  //     }
  //   })
  // ],
  style: 'forgewp', // "forgewp" (sharp corners) or "shadcn" (smooth modern curves)
  frameworkAdapter: 'react',

  i18n: {
    locales: ['en', 'de'],
    defaultLocale: 'en',
    provider: 'local',
  },

  settings: {
    layout: {
      contentSize: '720px',
      wideSize: '1200px',
    },
    color: {
      custom: true,
      palette: [
        { name: 'Brand Primary', slug: 'brand', color: '#14b8a6' },
        { name: 'Brand Secondary', slug: 'secondary', color: '#1e293b' },
        { name: 'Accent Amber', slug: 'accent', color: '#f59e0b' },
        { name: 'Background Light', slug: 'background', color: '#fafafa' },
        { name: 'Text Slate', slug: 'foreground', color: '#0f172a' },
      ],
    },
    typography: {
      fontSizes: [
        { name: 'Small', slug: 'sm', size: '0.875rem' },
        { name: 'Base', slug: 'base', size: '1rem' },
        { name: 'Large', slug: 'lg', size: '1.125rem' },
        { name: 'Extra Large', slug: 'xl', size: '1.25rem' },
      ],
      fontFamilies: [
        {
          name: 'Sans Serif (Inter Tight)',
          slug: 'sans',
          fontFamily: 'Inter Tight, system-ui, sans-serif',
        },
        {
          name: 'Inter Tight (Heading)',
          slug: 'heading',
          fontFamily: 'Inter Tight, system-ui, sans-serif',
        },
        {
          name: 'Serif (Lora)',
          slug: 'serif',
          fontFamily: 'Lora, Georgia, serif',
        },
      ],
      googleFonts: [
        'Inter Tight:wght@300;400;500;600;700',
        'Lora:ital,wght@0,400;0,500;1,400',
      ],
    },
  },
});

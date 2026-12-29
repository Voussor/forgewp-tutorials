import type { ReactNode } from 'react';
import { Hydrate, WpHead, PresetsStyle } from '@forgewp/react';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { ThemeHotkey } from '../components/theme-hotkey';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className='forgewp-root bg-background text-foreground'>
      {/* Dev-only preset variables and font enqueues (no-op in production) */}
      <PresetsStyle />

      {/*
        ── Global SEO defaults ──────────────────────────────────────────────────
        These apply to every page in your theme. Edit freely.
        Individual page files (page.tsx, single.tsx, etc.) can render their
        own <WpHead /> to override specific fields for that template.

        The ForgeWP compiler reads these props and writes them as native
        <meta> tags into your WordPress theme's <head> automatically.
        ─────────────────────────────────────────────────────────────────────── */}
      <WpHead
        description='A WordPress theme built with ForgeWP - React & Tailwind CSS'
        keywords='WordPress, React, Tailwind, ForgeWP'
        ogType='website'
        twitterCard='summary_large_image'
      />
      {/* Press "d" to switch between light and dark */}
      <Hydrate
        id='theme-hotkey'
        trigger='load'
      >
        <ThemeHotkey />
      </Hydrate>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

import { WpLink, WpMenu, useWpOption } from '@forgewp/react';

export function SiteHeader() {
  const siteName = useWpOption('blogname', 'My First Site');

  return (
    <header className='border-b border-stone-700 bg-[#0f1117] px-5 py-4 text-stone-400'>
      <div className='mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4'>
        <WpLink
          href='/'
          className='font-heading text-lg font-bold text-stone-100'
        >
          {siteName}
        </WpLink>
        <WpMenu
          location='primary'
          ariaLabel='Main menu'
          className='flex flex-wrap gap-6 text-sm'
          linkClassName='hover:text-brand'
        />
      </div>
    </header>
  );
}

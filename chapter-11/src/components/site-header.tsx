import { WpIcon, WpImage, WpLink, WpMenu, useWpOption } from '@forgewp/react';
import { buttonVariants } from '@/components/ui/button';
import { PhoneMenu } from './phone-menu';
import logo from '../assets/logo.svg';

export function SiteHeader() {
  const siteName = useWpOption('blogname', 'My First Site');

  return (
    <header className='sticky top-0 z-50 bg-background px-5 sm:px-10'>
      <div className='grid grid-cols-2 items-center gap-x-4 py-4 md:grid-cols-[1fr_auto_1fr]'>
        <WpLink
          href='/'
          className='flex items-center gap-2.5 font-medium tracking-tight'
        >
          <WpImage
            src={logo}
            alt=''
            className='size-6'
          />
          {siteName}
        </WpLink>
        <WpMenu
          location='primary'
          ariaLabel='Main menu'
          className='hidden md:flex'
          linkClassName={buttonVariants({ variant: 'ghost', size: 'sm' })}
        />
        <p className='hidden items-center gap-2 justify-self-end text-sm font-medium md:flex'>
          <WpIcon
            name='contrast'
            className='size-4'
          />
          Press D
        </p>
        <PhoneMenu />
      </div>
    </header>
  );
}

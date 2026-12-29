import { useWpOption, useWpThemeMod, WpIcon, WpMenu } from '@forgewp/react';
import { Button } from '@/components/ui/button';

export function SiteFooter() {
  const email = useWpOption('contact_email');
  const facebook = useWpOption('social_facebook');
  const instagram = useWpOption('social_instagram');
  const notice = useWpOption('site_notice');
  const footerText = useWpThemeMod('footer_text');

  return (
    <footer className='flex min-h-[90svh] flex-col px-5 pb-6 sm:px-10'>
      <div className='flex grow flex-col items-center justify-center py-24 text-center'>
        <a
          href={`mailto:${email}`}
          className='font-heading text-[clamp(3.5rem,10.5vw,12rem)] leading-[0.92] font-semibold tracking-[-0.04em]'
        >
          Say hello
        </a>
        <p className='mt-6 text-lg tracking-tight sm:text-xl'>{email}</p>
        {notice && <p className='mt-1 text-muted-foreground'>{notice}</p>}
      </div>
      <div className='grid items-center gap-4 text-sm font-medium md:grid-cols-[1fr_auto_1fr]'>
        <div className='-mx-3 flex flex-wrap items-center'>
          {facebook && (
            <Button
              asChild
              variant='ghost'
              size='sm'
            >
              <a href={facebook}>
                <WpIcon name='facebook' />
                Facebook
              </a>
            </Button>
          )}
          {instagram && (
            <Button
              asChild
              variant='ghost'
              size='sm'
            >
              <a href={instagram}>
                <WpIcon name='instagram' />
                Instagram
              </a>
            </Button>
          )}
        </div>
        <p className='text-muted-foreground'>{footerText}</p>
        <WpMenu
          location='footer'
          ariaLabel='Footer menu'
          className='flex flex-wrap gap-6 md:justify-self-end'
          linkClassName='hover:underline'
        />
      </div>
    </footer>
  );
}

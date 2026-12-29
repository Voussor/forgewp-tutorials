import { useWpOption, useWpThemeMod, WpMenu } from '@forgewp/react';

export function SiteFooter() {
  const siteName = useWpOption('blogname', 'My First Site');
  const email = useWpOption('contact_email');
  const notice = useWpOption('site_notice');
  const footerText = useWpThemeMod('footer_text');

  return (
    <footer className='border-t border-stone-700 bg-[#0f1117] px-5 py-10 text-sm text-stone-400'>
      <div className='mx-auto max-w-5xl'>
        <p className='font-heading text-lg font-bold text-stone-100'>
          {siteName}
        </p>
        {notice && <p className='mt-1'>{notice}</p>}
        <a
          href={`mailto:${email}`}
          className='mt-2 inline-block text-brand'
        >
          {email}
        </a>
        <WpMenu
          location='footer'
          ariaLabel='Footer menu'
          className='mt-6 flex flex-wrap gap-6'
          linkClassName='hover:text-brand'
        />
        <p className='mt-4'>{footerText}</p>
      </div>
    </footer>
  );
}

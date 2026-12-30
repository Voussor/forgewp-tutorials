import { WpLink } from '@forgewp/react';
import { buttonVariants } from '@/components/ui/button';
import { PhotoStrip } from '../components/photo-strip';

export default function NotFoundPage() {
  return (
    <div className='flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-12 overflow-hidden'>
      <div className='flex grow flex-col items-center justify-center px-5 pt-12 text-center'>
        <h1 className='font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em]'>
          Nothing here
        </h1>
        <p className='mt-6 text-lg tracking-tight sm:text-xl'>
          This page was moved, or it never existed.
        </p>
        <WpLink
          href='/'
          className={buttonVariants({ className: 'mt-8' })}
        >
          Back to the homepage
        </WpLink>
      </div>
      <PhotoStrip />
    </div>
  );
}

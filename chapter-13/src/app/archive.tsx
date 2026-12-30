import { WpPagination, WpQueryLoop, useWpArchiveTitle } from '@forgewp/react';
import { buttonVariants } from '@/components/ui/button';
import { PostCard } from '../components/post-card';

export default function ArchivePage() {
  const heading = useWpArchiveTitle();

  return (
    <div className='min-h-screen px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='text-center font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance'>
        {heading}
      </h1>
      <div className='mt-20 grid gap-x-5 gap-y-14 md:grid-cols-2'>
        <WpQueryLoop postType='post'>
          <PostCard />
        </WpQueryLoop>
      </div>
      <WpPagination
        className='mt-20 flex justify-center gap-3'
        linkClassName={buttonVariants({ variant: 'outline' })}
      />
    </div>
  );
}

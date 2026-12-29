import { WpQueryLoop, useWpArchiveTitle } from '@forgewp/react';
import { PostCard } from '../components/post-card';

export default function ArchivePage() {
  const heading = useWpArchiveTitle();

  return (
    <div className='min-h-screen bg-[#0f1117] px-5 py-16 light:bg-[#f6f5f3]'>
      <div className='mx-auto max-w-5xl'>
        <h1 className='font-heading text-4xl font-bold text-stone-100 light:text-slate-950'>
          {heading}
        </h1>
        <div className='mt-8 grid gap-4 sm:grid-cols-3'>
          <WpQueryLoop postType='post'>
            <PostCard />
          </WpQueryLoop>
        </div>
      </div>
    </div>
  );
}

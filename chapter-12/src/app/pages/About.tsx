import { BlockArea, WpImage, useWpTitle } from '@forgewp/react';

export default function About() {
  const title = useWpTitle();

  return (
    <article className='px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='text-center font-heading text-[clamp(3.5rem,10.5vw,12rem)] leading-[0.92] font-semibold tracking-[-0.04em]'>
        {title}
      </h1>
      <WpImage
        field='featuredImage'
        className='mt-16 max-h-[85svh] w-full object-cover'
      />
      <div className='prose prose-xl mx-auto mt-16 max-w-2xl prose-neutral dark:prose-invert'>
        <BlockArea name='about-content' />
      </div>
    </article>
  );
}

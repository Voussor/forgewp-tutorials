import {
  BlockArea,
  WpImage,
  useWpCustomField,
  useWpDate,
  useWpTaxonomyList,
  useWpTitle,
} from '@forgewp/react';
import Callout from '../blocks/Callout';

export default function SinglePage() {
  const title = useWpTitle();
  const date = useWpDate();
  const categories = useWpTaxonomyList('category');
  const readTime = useWpCustomField('read_time');

  return (
    <article className='px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='mx-auto max-w-6xl text-center font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance'>
        {title}
      </h1>
      <p className='mt-8 flex flex-wrap justify-center gap-x-6 text-lg tracking-tight'>
        <span>{date}</span>
        <span>{categories}</span>
        {readTime && <span>{readTime} min read</span>}
      </p>
      <WpImage
        field='featuredImage'
        size='full'
        className='mt-16 max-h-[85svh] w-full object-cover'
      />
      <div className='prose prose-xl mx-auto mt-16 max-w-2xl prose-neutral dark:prose-invert'>
        <BlockArea
          name='post-content'
          previewBlocks={{ callout: Callout }}
        />
      </div>
    </article>
  );
}

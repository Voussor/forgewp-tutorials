import {
  WpImage,
  useWpContent,
  useWpCustomField,
  useWpDate,
  useWpTaxonomyList,
  useWpTitle,
} from '@forgewp/react';

export default function SinglePage() {
  const title = useWpTitle();
  const content = useWpContent();
  const date = useWpDate();
  const categories = useWpTaxonomyList('category');
  const readTime = useWpCustomField('read_time');

  return (
    <div className='min-h-screen bg-[#0f1117] px-5 py-16'>
      <article className='mx-auto max-w-3xl'>
        <h1 className='font-heading text-4xl font-bold text-brand'>{title}</h1>
        <p className='mt-3 flex gap-4 text-sm text-stone-400'>
          <span>{date}</span>
          <span>{categories}</span>
          {readTime && <span>{readTime} min read</span>}
        </p>
        <WpImage
          field='featuredImage'
          size='large'
          className='mt-8 w-full rounded-md'
        />
        <div
          className='prose prose-invert mt-8 max-w-none'
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </article>
    </div>
  );
}

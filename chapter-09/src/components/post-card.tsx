import {
  useWpTitle,
  useWpPermalink,
  useWpExcerpt,
  useWpDate,
  useWpTaxonomyList,
  useWpCustomField,
  WpImage,
  WpLink,
} from '@forgewp/react';

export function PostCard() {
  const title = useWpTitle();
  const link = useWpPermalink();
  const excerpt = useWpExcerpt();
  const date = useWpDate();
  const categories = useWpTaxonomyList('category');
  const readTime = useWpCustomField('read_time');

  return (
    <article className='overflow-hidden rounded-md border border-stone-700 light:border-stone-300'>
      <WpImage
        field='featuredImage'
        size='large'
        className='aspect-video w-full object-cover'
      />
      <div className='p-4'>
        <p className='flex justify-between gap-3 text-xs text-stone-400 light:text-stone-600'>
          <span>{date}</span>
          <span>{categories}</span>
        </p>
        <h3 className='mt-2 font-heading text-lg font-bold text-brand'>
          <WpLink href={link}>{title}</WpLink>
        </h3>
        <p className='mt-1 text-sm text-stone-400 light:text-stone-600'>
          {excerpt}
        </p>
        {readTime && (
          <p className='mt-3 text-xs font-bold text-stone-100 light:text-slate-950'>
            {readTime} min read
          </p>
        )}
      </div>
    </article>
  );
}

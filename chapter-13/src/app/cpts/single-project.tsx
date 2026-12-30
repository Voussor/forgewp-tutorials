import {
  WpImage,
  useWpContent,
  useWpMeta,
  useWpTaxonomyList,
  useWpTitle,
} from '@forgewp/react';
import { defaults } from '../../../cms/editables/single-project';
import { AboutRow } from '@/components/about-row';

export default function SingleProject() {
  const title = useWpTitle();
  const content = useWpContent();
  const client = useWpMeta('client_name', defaults.client_name);
  const year = useWpMeta('year', defaults.year);
  const types = useWpTaxonomyList('project_type');

  return (
    <article className='px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='text-center font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance'>
        {title}
      </h1>
      <WpImage
        field='featuredImage'
        size='full'
        className='mt-16 max-h-[85svh] w-full object-cover'
      />
      <div className='mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20'>
        <div>
          <AboutRow title='Client'>{client}</AboutRow>
          <AboutRow title='Year'>{year}</AboutRow>
          <AboutRow title='Type'>{types}</AboutRow>
        </div>
        <div
          className='prose prose-xl prose-neutral dark:prose-invert'
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </article>
  );
}

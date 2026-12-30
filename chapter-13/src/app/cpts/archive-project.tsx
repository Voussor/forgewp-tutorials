import {
  WpImage,
  WpLink,
  WpQueryLoop,
  useWpMeta,
  useWpPermalink,
  useWpTitle,
} from '@forgewp/react';
import { defaults } from '../../../cms/editables/single-project';

function ProjectRow() {
  const title = useWpTitle();
  const link = useWpPermalink();
  const client = useWpMeta('client_name', defaults.client_name);
  const year = useWpMeta('year', defaults.year);

  return (
    <article className='group relative grid items-end gap-6 md:grid-cols-[2fr_1fr]'>
      <div className='aspect-video overflow-hidden bg-muted'>
        <WpImage
          field='featuredImage'
          size='full'
          className='size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]'
        />
      </div>
      <div>
        <h2 className='font-heading text-4xl font-semibold tracking-[-0.04em]'>
          <WpLink
            href={link}
            className='after:absolute after:inset-0'
          >
            {title}
          </WpLink>
        </h2>
        <p className='mt-3 text-lg tracking-tight text-muted-foreground'>
          {client}, {year}
        </p>
      </div>
    </article>
  );
}

export default function ProjectList() {
  return (
    <div className='min-h-screen px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='text-center font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em]'>
        Projects
      </h1>
      <div className='mt-20 grid gap-20'>
        <WpQueryLoop postType='project'>
          <ProjectRow />
        </WpQueryLoop>
      </div>
    </div>
  );
}

import {
  boolean,
  mergeEditable,
  pickEditable,
  WpEditable,
} from '@forgewp/react';
import { editable as frontPage } from '../../cms/editables/front-page';
import { PhotoStrip } from './photo-strip';

export const editable = mergeEditable(
  pickEditable(frontPage, {
    title: 'hero_title',
    text: 'hero_text',
  }),
  {
    showPhotos: boolean({ label: 'Show the photos', default: true }),
  },
);

interface HeroProps {
  title: string;
  text: string;
  showPhotos?: boolean;
  setAttributes?: (values: Partial<HeroProps>) => void;
}

/**
 * @forgewp-block
 * title: Hero
 * icon: cover-image
 * description: A big headline, a line of text, and a row of photos.
 */
export function Hero({
  title,
  text,
  showPhotos = true,
  setAttributes,
}: HeroProps) {
  return (
    <section className='flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-12 overflow-hidden'>
      <div className='flex grow flex-col items-center justify-center px-5 pt-12 text-center'>
        {setAttributes ? (
          <WpEditable
            tagName='h1'
            value={title}
            onChange={(value) => setAttributes({ title: value })}
            className='font-heading text-[clamp(3.5rem,10.5vw,12rem)] leading-[0.92] font-semibold tracking-[-0.04em]'
          />
        ) : (
          <h1 className='font-heading text-[clamp(3.5rem,10.5vw,12rem)] leading-[0.92] font-semibold tracking-[-0.04em]'>
            {title}
          </h1>
        )}
        {setAttributes ? (
          <WpEditable
            tagName='p'
            value={text}
            onChange={(value) => setAttributes({ text: value })}
            className='mt-6 text-lg tracking-tight sm:text-xl'
          />
        ) : (
          <p className='mt-6 text-lg tracking-tight sm:text-xl'>{text}</p>
        )}
      </div>
      {showPhotos && <PhotoStrip />}
    </section>
  );
}

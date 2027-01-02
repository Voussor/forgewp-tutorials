import type { CSSProperties } from 'react';
import {
  defineEditable,
  getEditableDefaults,
  image,
  repeater,
  WpImage,
} from '@forgewp/react';
import alarmClock from '../assets/alarm-clock.jpg';
import arch from '../assets/arch.jpg';
import dune from '../assets/dune.jpg';
import glassRoof from '../assets/glass-roof.jpg';
import orangeDune from '../assets/orange-dune.jpg';
import staircase from '../assets/staircase.jpg';
import typewriter from '../assets/typewriter.jpg';

export const editable = defineEditable({
  photos: repeater({
    label: 'Photos',
    min: 5,
    max: 9,
    fields: {
      photo: image({ label: 'Photo' }),
    },
    default: [
      { photo: { url: glassRoof, alt: '' } },
      { photo: { url: dune, alt: '' } },
      { photo: { url: typewriter, alt: '' } },
      { photo: { url: orangeDune, alt: '' } },
      { photo: { url: staircase, alt: '' } },
      { photo: { url: alarmClock, alt: '' } },
      { photo: { url: arch, alt: '' } },
    ],
  }),
});

const defaults = getEditableDefaults(editable);

interface PhotoStripProps {
  photos?: typeof defaults.photos;
}

/**
 * @forgewp-block
 * title: Photo strip
 * icon: images-alt2
 * description: A curved row of photos that fills the width of the page.
 */
export function PhotoStrip({ photos = defaults.photos }: PhotoStripProps) {
  const middle = (photos.length - 1) / 2;

  return (
    <div
      className='photo-strip'
      style={{ '--count': photos.length } as CSSProperties}
    >
      <div className='photo-strip-ring'>
        {photos.map((item, index) => (
          <div
            key={index}
            style={{ '--place': index - middle } as CSSProperties}
          >
            <WpImage
              src={item.photo}
              alt=''
              sizes='(max-width: 900px) 200px, 22vw'
              className='size-full object-cover'
            />
          </div>
        ))}
      </div>
    </div>
  );
}

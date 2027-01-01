import type { CSSProperties } from 'react';
import { WpImage } from '@forgewp/react';
import alarmClock from '../assets/alarm-clock.jpg';
import arch from '../assets/arch.jpg';
import dune from '../assets/dune.jpg';
import glassRoof from '../assets/glass-roof.jpg';
import orangeDune from '../assets/orange-dune.jpg';
import staircase from '../assets/staircase.jpg';
import typewriter from '../assets/typewriter.jpg';

// 0 is the middle of the row.
const photos = [
  { place: -3, src: glassRoof },
  { place: -2, src: dune },
  { place: -1, src: typewriter },
  { place: 0, src: orangeDune },
  { place: 1, src: staircase },
  { place: 2, src: alarmClock },
  { place: 3, src: arch },
];

/**
 * @forgewp-block
 * title: Photo strip
 * icon: images-alt2
 * description: A curved row of photos that fills the width of the page.
 */
export function PhotoStrip() {
  return (
    <div className='photo-strip'>
      <div className='photo-strip-ring'>
        {photos.map((photo) => (
          <div
            key={photo.place}
            style={{ '--place': photo.place } as CSSProperties}
          >
            <WpImage
              src={photo.src}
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

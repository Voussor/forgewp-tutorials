/**
 * Front Page — single editable contract.
 *
 * Source of truth for:
 *  - ACF field group (src/app/page.tsx)
 *  - useWpMeta defaults on this template's section components
 *
 * Read a field with useWpMeta('key', defaults.key), or share a subset with
 * a Gutenberg block via pickEditable(editable, { localName: 'key' }).
 *
 * Available field helpers: text, richText, image, boolean, repeater,
 * color, url, select, number, icon — import the ones you use above.
 */
import { defineEditable, getEditableDefaults, image, text } from '@forgewp/react';
import desk from '../../src/assets/desk.jpg';

export const editable = defineEditable({
  hero_title: text({
    label: 'Headline',
    default: 'My First Theme',
  }),
  hero_text: text({
    label: 'Line below the headline',
    default: 'Notes on building WordPress themes with React',
  }),
  about_photo: image({
    label: 'Photo next to About this site',
    default: {
      url: desk,
      alt: 'White chairs around a wooden table by a window',
    },
  }),
});

export const defaults = getEditableDefaults(editable);

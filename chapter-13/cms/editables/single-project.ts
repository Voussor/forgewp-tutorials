/**
 * Single Project — single editable contract.
 *
 * Source of truth for:
 *  - ACF field group (src/app/cpts/single-project.tsx)
 *  - useWpMeta defaults on this template's section components
 *
 * Read a field with useWpMeta('key', defaults.key), or share a subset with
 * a Gutenberg block via pickEditable(editable, { localName: 'key' }).
 *
 * Available field helpers: text, richText, image, boolean, repeater,
 * color, url, select, number, icon — import the ones you use above.
 */
import { defineEditable, getEditableDefaults, text } from '@forgewp/react';

export const editable = defineEditable({
  client_name: text({
    label: 'Client',
    default: 'My own project',
  }),
  year: text({
    label: 'Year',
    default: '2026',
  }),
});

export const defaults = getEditableDefaults(editable);

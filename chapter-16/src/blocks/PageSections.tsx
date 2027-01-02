import { defineBlock } from '@forgewp/react';

export default defineBlock({
  name: 'page-sections',
  title: 'Page sections',
  category: 'design',
  icon: 'layout',
  description: 'A whole page, one section below the other.',
  attributes: {},
  innerBlocks: {
    allowedBlocks: ['hero', 'card-row', 'callout', 'photo-strip'],
    template: [
      ['hero'],
      ['card-row'],
      ['callout', { title: 'Any questions?', text: 'Write to me. I answer every message.' }],
    ],
    templateLock: false,
    orientation: 'vertical',
  },
  shell: {
    className: 'not-prose',
    gridClassName: 'flex flex-col',
  },
  edit: () => null,
});

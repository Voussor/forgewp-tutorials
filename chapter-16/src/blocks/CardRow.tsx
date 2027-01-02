import { defineBlock } from '@forgewp/react';

export default defineBlock({
  name: 'card-row',
  title: 'Card row',
  category: 'design',
  icon: 'columns',
  description: 'A row of cards. Add as many as you need.',
  attributes: {},
  innerBlocks: {
    allowedBlocks: ['feature-card'],
    template: [['feature-card'], ['feature-card'], ['feature-card']],
    templateLock: false,
    orientation: 'horizontal',
  },
  shell: {
    className: 'not-prose px-5 py-20 sm:px-10',
    gridClassName:
      'grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-3',
  },
  edit: () => null,
});

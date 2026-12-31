import { defineBlock, WpEditable, WpIcon } from '@forgewp/react';

export default defineBlock({
  name: 'callout',
  title: 'Callout',
  category: 'design',
  icon: 'lightbulb',
  description: 'A short tip that stands out from the text.',
  attributes: {
    title: { type: 'string', label: 'Title', default: 'Good to know' },
    text: { type: 'string', label: 'Text', default: 'Write your tip here.' },
    icon: {
      type: 'string',
      label: 'Icon',
      control: 'icon',
      options: ['lightbulb', 'info', 'triangle-alert'],
      default: 'lightbulb',
    },
  },
  edit: ({ attributes, setAttributes }) => (
    <aside className='not-prose my-10 flex gap-5 bg-muted p-6 sm:p-8'>
      <WpIcon
        name={attributes.icon}
        className='size-7 shrink-0 text-brand'
      />
      <div>
        <WpEditable
          tagName='h3'
          value={attributes.title}
          onChange={(value) => setAttributes({ title: value })}
          className='text-xl font-semibold tracking-tight'
        />
        <WpEditable
          tagName='p'
          value={attributes.text}
          onChange={(value) => setAttributes({ text: value })}
          className='mt-2 text-lg'
        />
      </div>
    </aside>
  ),
  save: ({ attributes }) => (
    <aside className='not-prose my-10 flex gap-5 bg-muted p-6 sm:p-8'>
      <WpIcon
        name={attributes.icon}
        className='size-7 shrink-0 text-brand'
      />
      <div>
        <h3 className='text-xl font-semibold tracking-tight'>
          {attributes.title}
        </h3>
        <p className='mt-2 text-lg'>{attributes.text}</p>
      </div>
    </aside>
  ),
});

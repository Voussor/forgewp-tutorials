# Chapter 14: Build your first block

Build a callout, a box that makes one thing stand out, and let the writer add it, type in it and choose its icon in the WordPress editor.

**Start from:** your project at the end of [Chapter 13](../chapter-13).

**Finished files:** [Callout.tsx](src/blocks/Callout.tsx), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.29 and `@forgewp/react` 0.6.14 or later. To update both, run `pnpm update @forgewp/compiler @forgewp/react`. With an older compiler, the icons in your block can come out wrong.

## 1. Do you need a block?

A block has two parts. The **design** is your code, in your theme. The **words** are saved in WordPress, inside the post.

| Who decides where it goes? | Use |
|---|---|
| It's always in the same place, like your header | A component |
| The place is always the same, but someone else writes the words | A field, as in [Chapter 8](../chapter-08) and [Chapter 12](../chapter-12) |
| The writer decides where it goes, and how many there are | A block |

## 2. Create the block

```bash
pnpm forgewp make:block Callout --attributes=title,text
```

**Attributes** are the things a writer can change. For another block, choose other names, such as `--attributes=quote,author`. If a name needs two words, join them with an underscore, as in `button_text`.

The new file is `src/blocks/Callout.tsx`. You can delete `src/blocks/IntroBlock.tsx`, the example that came with your starter.

Replace everything in `src/blocks/Callout.tsx` with:

```tsx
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
  },
  edit: ({ attributes, setAttributes }) => (
    <aside className='not-prose my-10 flex gap-5 bg-muted p-6 sm:p-8'>
      <WpIcon
        name='lightbulb'
        className='size-7 shrink-0'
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
        name='lightbulb'
        className='size-7 shrink-0'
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
```

| Line | What it does |
|---|---|
| `name` | WordPress saves it in every post that uses the block. Choose it once, and don't change it |
| `title` | What people see in the editor. You can change it whenever you like |
| `category` | The group the block is listed in. `design` is under **ForgeWP Design** |
| `icon` | The small picture in the editor, from the [Dashicons list](https://developer.wordpress.org/resource/dashicons/), without `dashicons-`. Visitors never see it |
| `edit` | What the writer sees, in the editor |
| `save` | What your visitors see, on the site |

- **`WpEditable`** lets people type right inside the block. It's optional, and it's only for text. With a normal heading in `edit`, people can still change the title, but only in the sidebar.
- **`edit` and `save` have the same design.** When you change a class in one, change it in the other too.
- **`not-prose`** tells the `prose` classes of your posts to leave the block alone.

## 3. Export it and use it in a post

In `wp.config.ts`:

```ts
version: '0.11.0',
```

```bash
pnpm export
```

ForgeWP finds every file in `src/blocks` by itself. Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

1. Open **Posts**, then **My first post**, and click at the end of the first paragraph.
2. Click the blue **+** at the top left, search for `callout` and click it.
3. Triple-click the title and type `Keep your changes`.
4. Triple-click the text and type `Edit your theme on your computer, never in WordPress.`
5. Save, and open the post.

## 4. How `WpIcon` finds an icon

If the name is in your code, the icon is in your theme. When you export, ForgeWP copies only the [Lucide icons](https://lucide.dev/icons) that you name.

- **A wrong name:** no icon on your site, a grey square in the dev server, and a warning when you export.
- **Size:** a class name, such as `size-7` for 28 pixels.
- **Colour:** the colour of the text around it, or a class name such as `text-brand`.

## 5. Let the writer choose the icon

In `src/blocks/Callout.tsx`, below the `text` attribute, add:

```tsx
    icon: {
      type: 'string',
      label: 'Icon',
      control: 'icon',
      options: ['lightbulb', 'info', 'triangle-alert'],
      default: 'lightbulb',
    },
```

`control: 'icon'` shows a row of icons in the sidebar. `options` is the list people choose from. Without it, they choose from the 16 icons that come with ForgeWP.

Then replace `WpIcon` in `edit`, and do the same in `save`:

```tsx
      <WpIcon
        name={attributes.icon}
        className='size-7 shrink-0 text-brand'
      />
```

## 6. Update every callout at once

In `wp.config.ts`:

```ts
version: '0.12.0',
```

```bash
pnpm export
```

Upload the zip again. The callout in your post now has your brand colour, and you never opened the post. If you switch to a different theme one day, the words stay saved in the post, but the design doesn't come along.

- **Change the icon:** edit the post, click the callout, and choose the **info** icon in the sidebar.
- **Add one to a page:** open **About** in the editor. Press Enter after the first paragraph, type `/callout`, and press Enter again. Choose the triangle, and type `Work in progress` and `I am still building this site, so things may change.`

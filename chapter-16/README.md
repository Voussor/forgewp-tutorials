# Chapter 16: Build bigger blocks

Let the writer choose the photos in the photo strip, put cards in a row that can grow, and build a whole homepage with one block.

**Start from:** your project at the end of [Chapter 15](../chapter-15).

**Finished files:** [photo-strip.tsx](src/components/photo-strip.tsx), [globals.css](src/app/globals.css), [feature-card.tsx](src/components/feature-card.tsx), [page.tsx](src/app/page.tsx), [CardRow.tsx](src/blocks/CardRow.tsx), [PageSections.tsx](src/blocks/PageSections.tsx), [front-page.ts](cms/editables/front-page.ts), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.31 or later. To update, run `pnpm update @forgewp/compiler`. With older versions, the cards are empty in the WordPress editor, and the hero block loses its photos.

## 1. Repeater or shell?

| The writer needs more than one of | Use |
|---|---|
| Something simple, like a photo | A repeater: a list inside one block |
| Something of its own, like a card or a whole section | A shell: a block that holds other blocks |

## 2. Turn the photos into a list

In `src/components/photo-strip.tsx`:

Replace `import { WpImage } from '@forgewp/react';` with:

```tsx
import {
  defineEditable,
  getEditableDefaults,
  image,
  repeater,
  WpImage,
} from '@forgewp/react';
```

Replace the old list, and the comment above it, with:

```tsx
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
```

Replace the component, and leave the `@forgewp-block` comment above it, with:

```tsx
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
```

`min` and `max` are the limits: never fewer than five photos, and never more than nine.

The curve was made for seven photos. To let it work with any number, open `src/app/globals.css`.

In `.photo-strip`, replace the first two lines with:

```css
  --photo: calc(max(15vw, 8.5rem) * 7 / var(--count));
  --radius-3d: calc(max(15vw, 8.5rem) * 3.97);
```

In `.photo-strip-ring > *`, replace the line with `rotateY` with:

```css
  transform: rotateY(calc(var(--place) * -105deg / var(--count)))
```

## 3. Let the writer choose the photos

In `wp.config.ts`:

```ts
  version: '0.14.0',
```

Run `pnpm export`, upload the zip, and open your **Start here** page. Click the photo strip. In the sidebar you can replace, add, move and remove photos.

## 4. Turn the card into a block

In `src/components/feature-card.tsx`:

Replace everything with this. The photo is a prop now, like the others.

```tsx
import {
  defineEditable,
  icon,
  image,
  text,
  WpEditable,
  WpIcon,
  WpImage,
} from '@forgewp/react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import bridge from '../assets/bridge.jpg';

export const editable = defineEditable({
  photo: image({ label: 'Photo', default: { url: bridge, alt: '' } }),
  icon: icon({
    label: 'Icon',
    options: ['blocks', 'book-open', 'code', 'heart'],
    default: 'blocks',
  }),
  title: text({ label: 'Title', default: 'Card title' }),
  text: text({ label: 'Text', default: 'One short sentence.' }),
});

interface FeatureCardProps {
  photo: string | { url: string };
  icon: string;
  title: string;
  text: string;
  setAttributes?: (values: Partial<FeatureCardProps>) => void;
}

/**
 * @forgewp-block
 * title: Feature card
 * icon: format-image
 * description: A photo with a title, an icon and a short text.
 */
export function FeatureCard({
  photo,
  icon,
  title,
  text,
  setAttributes,
}: FeatureCardProps) {
  return (
    <Card className='relative aspect-[4/5] justify-between overflow-hidden p-6 text-white'>
      <CardContent className='absolute inset-0'>
        <WpImage
          src={photo}
          alt=''
          className='size-full object-cover'
        />
        <div className='absolute inset-0 bg-linear-to-b from-black/75 via-transparent to-black/75' />
      </CardContent>
      <CardHeader className='relative'>
        <CardTitle className='text-2xl tracking-tight'>
          {setAttributes ? (
            <WpEditable
              tagName='span'
              value={title}
              onChange={(value) => setAttributes({ title: value })}
            />
          ) : (
            title
          )}
        </CardTitle>
        <CardAction>
          <WpIcon
            name={icon}
            className='size-6'
          />
        </CardAction>
      </CardHeader>
      <CardDescription className='relative text-lg text-white'>
        {setAttributes ? (
          <WpEditable
            tagName='span'
            value={text}
            onChange={(value) => setAttributes({ text: value })}
          />
        ) : (
          text
        )}
      </CardDescription>
    </Card>
  );
}
```

In `src/app/page.tsx`:

Replace the card, from `<FeatureCard` to `</FeatureCard>`, with:

```tsx
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              text={feature.text}
              photo={feature.photo}
            />
```

## 5. Make the row

```bash
pnpm forgewp make:shell CardRow --children=feature-card --layout=3-col --yes
```

In `src/blocks/CardRow.tsx`:

Replace everything with:

```tsx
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
```

| `templateLock` | The writer can |
|---|---|
| `false` | add, remove, move and edit |
| `'insert'` | move and edit |
| `'all'` | only edit |

## 6. Put whole sections in a shell

```bash
pnpm forgewp make:shell PageSections --children=hero,card-row,callout --layout=stack --yes
```

`stack` puts the sections one below the other. `card-row` is a shell too, so this is a shell inside a shell.

In `src/blocks/PageSections.tsx`:

Replace everything with:

```tsx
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
```

## 7. A photo for your homepage

In `cms/editables/front-page.ts`:

Add `image` to the import from `@forgewp/react`, and import the photo below it:

```ts
import { defineEditable, getEditableDefaults, image, text } from '@forgewp/react';
import desk from '../../src/assets/desk.jpg';
```

Below `hero_text`:

```ts
  about_photo: image({
    label: 'Photo next to About this site',
    default: {
      url: desk,
      alt: 'White chairs around a wooden table by a window',
    },
  }),
```

In `src/app/page.tsx`:

Below the two `useWpMeta` lines:

```tsx
  const aboutPhoto = useWpMeta('about_photo', defaults.about_photo);
```

Replace the photo next to About this site with:

```tsx
        <WpImage
          src={aboutPhoto}
          className='aspect-[4/5] w-full object-cover'
        />
```

Delete this line at the top:

```tsx
import desk from '../assets/desk.jpg';
```

With `field`, `WpImage` gets a photo from the post by its name. With `src`, you hand it the photo yourself.

## 8. Build the page in WordPress

In `wp.config.ts`:

```ts
  version: '0.15.0',
```

Run `pnpm export` and upload the zip again. Open **Start here**, click the callout, then add **Card row** with the blue **+**.

| Card | Title | Text | Icon |
|---|---|---|---|
| 1 | Short posts | One idea at a time. | book-open |
| 2 | Real code | Every step is tested. | code |
| 3 | Free to use | Copy what you need. | blocks |
| 4 | Made for you | Tell me what's missing. | heart |

To add the fourth card, select the whole row and click the black **+** in its corner.

For the homepage photo, open **Home**, then **Meta Boxes** below the editor, and click **Add Image**. This box needs the ACF plugin, like the others on that page. The blocks don't.

## 9. Build your homepage with one block

1. Open **Home**. On the right, open **ForgeWP Page Settings** and tick **Build this page with blocks**. This is the same as choosing the **ForgeWP Builder** template.
2. Click the blue **+** and add **Page sections**.
3. Type `Learn by building` as the headline, and fill in the cards:

| Card | Title | Text | Icon |
|---|---|---|---|
| 1 | Components | Small pieces you can reuse. | blocks |
| 2 | Props | Different content each time. | code |
| 3 | WordPress | Exported as a normal theme. | book-open |

To go back to the homepage from your code, take the tick away and click **Save**. Your blocks stay in the editor.

## Practise

Turn **About this site** into a section. Make `AboutRow` a block, then make a shell that holds three of them, with the layout `stack`. Add the name of that shell to `allowedBlocks` in `PageSections.tsx`.

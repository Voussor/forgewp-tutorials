# Chapter 15: Turn your components into blocks

Turn the photo strip and the top of your homepage into blocks with one comment, preview your blocks on your computer, and build a new page with ForgeWP Builder.

**Start from:** your project at the end of [Chapter 14](../chapter-14).

**Finished files:** [photo-strip.tsx](src/components/photo-strip.tsx), [hero.tsx](src/components/hero.tsx), [page.tsx](src/app/page.tsx), [single.tsx](src/app/single.tsx), [mock-data.ts](cms/mock-data.ts), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.30 and `@forgewp/react` 0.6.15 or later. To update both, run `pnpm update @forgewp/compiler @forgewp/react`. With older versions, the photo strip block shows no photos.

## 1. Which way should you choose?

| What you have | Use |
|---|---|
| A component, and the design is the same for the writer and the visitor | The `@forgewp-block` comment |
| Something completely new, or the writer should see something different from the visitor | `make:block`, as in [Chapter 14](../chapter-14) |

## 2. Turn the photo strip into a block

In `src/components/photo-strip.tsx`, right above `export function PhotoStrip()`:

```tsx
/**
 * @forgewp-block
 * title: Photo strip
 * icon: images-alt2
 * description: A curved row of photos that fills the width of the page.
 */
```

Type `@forgewp-block` exactly like this. The other three lines are optional. The comment has to be right above the component, and the component needs the word `export` in front of it.

```bash
pnpm export
```

ForgeWP writes the block in `src/blocks/generated/PhotoStripBlock.tsx`.

- **Don't edit that file.** ForgeWP writes it again every time you export. Change the component or the comment instead.
- **Don't rename the component** once people use the block. WordPress saves the block's name, `photo-strip`, in every post that uses it.
- **Don't want the block any more?** Delete the comment and export again.

## 3. Move the hero into a component

Only a component can become a block, so the top of the homepage gets its own. Make a new file, `src/components/hero.tsx`:

```tsx
import { WpEditable } from '@forgewp/react';
import { PhotoStrip } from './photo-strip';

interface HeroProps {
  title: string;
  text: string;
  setAttributes?: (values: Partial<HeroProps>) => void;
}

/**
 * @forgewp-block
 * title: Hero
 * icon: cover-image
 * description: A big headline, a line of text, and a row of photos.
 */
export function Hero({ title, text, setAttributes }: HeroProps) {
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
      <PhotoStrip />
    </section>
  );
}
```

`setAttributes` is only there in the WordPress editor. That's how the component knows when to show `WpEditable`.

In `src/app/page.tsx`, replace the first `<section>` with:

```tsx
      <Hero
        title={heroTitle}
        text={heroText}
      />
```

Replace the import of `PhotoStrip` with:

```tsx
import { Hero } from '../components/hero';
```

Run `pnpm dev` and look at the homepage. It should look the same as before. Then stop it and export again. The new block is in `src/blocks/generated/HeroBlock.tsx`.

## 4. Borrow the boxes from your homepage

| You want to | Use |
|---|---|
| Use boxes that a page already has | `pickEditable` |
| Add your own boxes to the ones you borrowed | `mergeEditable` |
| Write a new list that shares nothing with a page | `defineEditable`, as in [Chapter 12](../chapter-12) |

The block borrows the label and the default text, not the words people type. All three are optional.

In `src/components/hero.tsx`, replace the first import with:

```tsx
import { pickEditable, WpEditable } from '@forgewp/react';
import { editable as frontPage } from '../../cms/editables/front-page';
```

Below the imports:

```tsx
export const editable = pickEditable(frontPage, {
  title: 'hero_title',
  text: 'hero_text',
});
```

On the left is the name in the block. On the right is the name on the homepage.

## 5. Add a switch for the photos

In the same file, replace the first import with:

```tsx
import {
  boolean,
  mergeEditable,
  pickEditable,
  WpEditable,
} from '@forgewp/react';
```

Replace the list with:

```tsx
export const editable = mergeEditable(
  pickEditable(frontPage, {
    title: 'hero_title',
    text: 'hero_text',
  }),
  {
    showPhotos: boolean({ label: 'Show the photos', default: true }),
  },
);
```

In `HeroProps`, below `text: string;`:

```tsx
  showPhotos?: boolean;
```

In `Hero`, below `text,`:

```tsx
  showPhotos = true,
```

Replace `<PhotoStrip />` with:

```tsx
      {showPhotos && <PhotoStrip />}
```

Export again. `HeroBlock.tsx` now has the labels and default words from your homepage, and the switch.

## 6. Preview blocks in the dev server

`previewBlocks` tells the dev server which blocks to show inside a post. It's optional, and it only works on your computer.

In `src/app/single.tsx`, replace `useWpContent,` in the first import with `BlockArea,`. Below that import:

```tsx
import Callout from '../blocks/Callout';
```

Delete the line `const content = useWpContent();`. Then replace the `div` that shows the content with:

```tsx
      <div className='prose prose-xl mx-auto mt-16 max-w-2xl prose-neutral dark:prose-invert'>
        <BlockArea
          name='post-content'
          previewBlocks={{ callout: Callout }}
        />
      </div>
```

Now give a sample post a callout:

1. In WordPress, open **My first post** in the editor. Click the three dots at the top right and choose **Code editor**.
2. Copy everything in the big box, then click **Exit code editor**.
3. In `cms/mock-data.ts`, find the post **Welcome to ForgeWP** and replace its `content` with what you copied, between two backticks:

```ts
`<!-- wp:paragraph -->
<p>This post lives in WordPress, not in my code.</p>
<!-- /wp:paragraph -->

<!-- wp:forgewp/callout {"title":"Keep your changes","text":"Edit your theme on your computer, never in WordPress.","icon":"info"} /-->

<!-- wp:heading -->
<h2 class="wp-block-heading">What I learned</h2>
<!-- /wp:heading -->

<!-- wp:list -->
<ul class="wp-block-list"><!-- wp:list-item -->
<li>Content lives in WordPress</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>The theme decides how it looks</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list -->`
```

Run `pnpm dev` and open **Welcome to ForgeWP**. The callout is there.

## 7. Build a page with ForgeWP Builder

In `wp.config.ts`:

```ts
version: '0.13.0',
```

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

1. Go to **Pages** and click **Add Page**. Type the title `Start here`.
2. Click **Template** on the right and choose **ForgeWP Builder**.
3. Click the blue **+**, search for `forgewp` and click **Hero**. Type `New here?` and `This page helps you find your way around.`
4. In the sidebar, switch off **Show the photos**.
5. Add **Photo strip**, then **Callout**. In the callout, type `Start with any post` and `Each one is short, and explains one idea.`
6. In the small toolbar above the callout, click the arrow that points up, so it moves above the photos.
7. Click **Publish** twice, and open the page.

Use **ForgeWP Builder** for a page made of blocks you designed. If you mostly want to write, choose **About**, because it keeps your text in a narrow column.

# Chapter 12: Edit your pages in WordPress

Make the text on your homepage editable from the dashboard, then build an About page that anyone can write without breaking your design.

**Start from:** your project at the end of [Chapter 11](../chapter-11).

**Finished files:** [front-page.ts](cms/editables/front-page.ts), [page.tsx](src/app/page.tsx), [About.tsx](src/app/pages/About.tsx), [routes.tsx](src/app/routes.tsx), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.23 and `@forgewp/react` 0.6.12 or later. To update both, run `pnpm update @forgewp/compiler @forgewp/react`. In WordPress, keep the plugin **Advanced Custom Fields** active, from [Chapter 8](../chapter-08).

## 1. Who can change what?

| Part of the page | Example | What to use |
|---|---|---|
| Fixed, yours | The layout, the spacing, the size of the photos | Normal code |
| Short text, always in the same place | A headline | A field: `make:editable` and `useWpMeta` |
| Open, anything can go there | The text of an About page | `BlockArea` |

## 2. Make a list of fields

```bash
pnpm forgewp make:editable FrontPage --fields=hero_title:text,hero_text:text
```

This makes `cms/editables/front-page.ts`. Change the labels and the defaults:

```ts
export const editable = defineEditable({
  hero_title: text({
    label: 'Headline',
    default: 'My First Theme',
  }),
  hero_text: text({
    label: 'Line below the headline',
    default: 'Notes on building WordPress themes with React',
  }),
});
```

The label is what people read in WordPress. The default is what your site shows until someone types something else.

## 3. Which name do you type?

The name tells ForgeWP which page the fields belong to.

| You type | The fields belong to |
|---|---|
| `FrontPage`, `HomePage` or `Home` | Your homepage, `src/app/page.tsx` |
| `About` or `AboutPage` | `src/app/pages/About.tsx` |
| A name with no page, like `LandingPage` | No page yet, and the terminal warns you |

## 4. Use the fields on the homepage

In `src/app/page.tsx`, replace the first import with:

```tsx
import { WpImage, WpQueryLoop, useWpMeta } from '@forgewp/react';
import { defaults } from '../../cms/editables/front-page';
```

At the top of `HomePage`, above `return`, add:

```tsx
const heroTitle = useWpMeta('hero_title', defaults.hero_title);
const heroText = useWpMeta('hero_text', defaults.hero_text);
```

In the `h1`, replace `My First Theme` with:

```tsx
{heroTitle}
```

In the paragraph below it, replace the sentence with:

```tsx
{heroText}
```

```bash
pnpm dev
```

The page looks the same as before. The words now come from the fields.

## 5. Build the About page

Leave the dev server running, and open a second terminal:

```bash
pnpm forgewp make:page About
```

Every file in `src/app/pages` becomes a page template, which is a design that a WordPress page can use. Replace everything in `src/app/pages/About.tsx` with:

```tsx
import { BlockArea, WpImage, useWpTitle } from '@forgewp/react';

export default function About() {
  const title = useWpTitle();

  return (
    <article className='px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='text-center font-heading text-[clamp(3.5rem,10.5vw,12rem)] leading-[0.92] font-semibold tracking-[-0.04em]'>
        {title}
      </h1>
      <WpImage
        field='featuredImage'
        className='mt-16 max-h-[85svh] w-full object-cover'
      />
      <div className='prose prose-xl mx-auto mt-16 max-w-2xl prose-neutral dark:prose-invert'>
        <BlockArea name='about-content' />
      </div>
    </article>
  );
}
```

`BlockArea` is the open area. What people write in the WordPress editor appears there.

## 6. Preview it on your computer

In `src/app/routes.tsx`, below the import of `ArchivePage`, add:

```tsx
import * as AboutPage from './pages/About';
```

Above the comment `Fallback route`, add:

```tsx
{/* About page preview */}
<Route
  path='/about'
  component={withLayout(AboutPage)}
/>
```

Open `localhost:5173/about`.

## 7. Export and update your theme

In `wp.config.ts`:

```ts
version: '0.9.0',
```

In the terminal that runs the dev server, press **Ctrl + C**, then:

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

## 8. Write your pages in WordPress

- **Homepage:** open **Pages**, then **Home**. At the bottom, click **Meta Boxes**. Your two fields are under **Front Page Content**. If you don't see them, check that Advanced Custom Fields is active.
- **About:** open **Pages**, then **About**. **Template** on the right already says About. Write below the title. For a heading, type `##` and a space. Click **Set featured image** for the big photo.
- **Terms:** open the page, click **Template** and choose **About**. One template can be used by as many pages as you like.

Your words are saved in WordPress, so they stay when you update the theme.

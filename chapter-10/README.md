# Chapter 10: Images, icons and logos

Add a logo, a homepage photo, icons and social links, then replace the browser tab icon and the theme preview with your own.

**Start from:** your project at the end of [Chapter 9](../chapter-09).

**Images:** [logo.svg](src/assets/logo.svg), [hero.jpg](src/assets/hero.jpg), [screenshot.png](cms/screenshot.png). Open one, then use the download button. You can also use your own.

**Finished files:** [site-header.tsx](src/components/site-header.tsx), [page.tsx](src/app/page.tsx), [feature-card.tsx](src/components/feature-card.tsx), [site-footer.tsx](src/components/site-footer.tsx), [favicon.svg](public/favicon.svg), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.21 and `@forgewp/react` 0.6.11 or later. With older versions, images from `src/assets` are broken on your site, and some icons don't show. To update both, run `pnpm update @forgewp/compiler @forgewp/react`.

## 1. Where does an image go?

| Image | Where | Example |
|---|---|---|
| Content, changed by the person who writes the posts | The Media Library in WordPress | The featured image of a post |
| Design, changed by you | `src/assets` | Your logo, the homepage photo |
| A file that must keep its name and address | `public` | The icon in the browser tab |

## 2. Get the files

Create a folder called `assets` inside `src`. Put `logo.svg` and `hero.jpg` in it.

## 3. Add your logo

```bash
pnpm dev
```

In `src/components/site-header.tsx`, change the import and add the logo:

```tsx
import { WpImage, WpLink, WpMenu, useWpOption } from '@forgewp/react';
import logo from '../assets/logo.svg';
```

Right above `{siteName}`, add:

```tsx
<WpImage
  src={logo}
  alt=''
  className='size-8'
/>
```

Change the classes on the `<WpLink>` around it to:

```tsx
className='flex items-center gap-3 font-heading text-lg font-bold text-stone-100'
```

`alt` is empty on purpose, because the site name is right next to the logo.

## 4. Add a photo

In `src/app/page.tsx`, change the ForgeWP import:

```tsx
import { Hydrate, WpImage, WpQueryLoop } from '@forgewp/react';
```

Below the `PostCard` import, add:

```tsx
import heroPhoto from '../assets/hero.jpg';
```

Replace the `<h1>` and the paragraph below it with:

```tsx
<div className='grid items-center gap-10 sm:grid-cols-2'>
  <div>
    <h1 className='font-heading text-5xl font-bold text-stone-100 light:text-slate-950'>
      My first ForgeWP theme.
    </h1>
    <p className='mt-4 max-w-xl text-lg text-stone-400 light:text-stone-600'>
      Notes on building WordPress themes with React.
    </p>
  </div>
  <WpImage
    src={heroPhoto}
    alt='A laptop, a notebook and a cup of coffee on a wooden desk'
    priority
    className='rounded-md'
  />
</div>
```

Use `priority` only for the main image at the top of a page.

## 5. What happens to your photo

When you export, ForgeWP makes smaller WebP copies of the photo, and each browser picks the one that fits its screen. You don't have to do anything. WordPress does the same for images you upload there.

## 6. Icons for your cards

Find an icon's name at [lucide.dev/icons](https://lucide.dev/icons).

Replace `src/components/feature-card.tsx` with:

```tsx
import { WpIcon } from '@forgewp/react';

interface FeatureCardProps {
  icon: string;
  title: string;
  text: string;
}

export function FeatureCard({ icon, title, text }: FeatureCardProps) {
  return (
    <div className='rounded-md border border-stone-700 p-4 light:border-stone-300'>
      <WpIcon
        name={icon}
        className='size-6 text-brand'
      />
      <h2 className='mt-3 font-heading font-bold text-brand'>{title}</h2>
      <p className='mt-1 text-sm text-stone-400 light:text-stone-600'>{text}</p>
    </div>
  );
}
```

In `src/app/page.tsx`, give each feature an icon:

```tsx
const features = [
  { icon: 'blocks', title: 'Components', text: 'Small pieces you can reuse.' },
  {
    icon: 'sliders-horizontal',
    title: 'Props',
    text: 'Different content each time.',
  },
  { icon: 'globe', title: 'WordPress', text: 'Exported as a normal theme.' },
];
```

On `<FeatureCard>`, right below `key`, add:

```tsx
icon={feature.icon}
```

A grey square means the name isn't right. Check its spelling on the Lucide site.

## 7. Social links

In `src/components/site-footer.tsx`, change the import:

```tsx
import { useWpOption, useWpThemeMod, WpIcon, WpMenu } from '@forgewp/react';
```

Below the `email` line, add:

```tsx
const facebook = useWpOption('social_facebook');
const instagram = useWpOption('social_instagram');
```

Below the email link, add:

```tsx
<div className='mt-4 flex gap-4'>
  {facebook && (
    <a
      href={facebook}
      aria-label='Facebook'
      className='hover:text-brand'
    >
      <WpIcon
        name='facebook'
        className='size-5'
      />
    </a>
  )}
  {instagram && (
    <a
      href={instagram}
      aria-label='Instagram'
      className='hover:text-brand'
    >
      <WpIcon
        name='instagram'
        className='size-5'
      />
    </a>
  )}
</div>
```

A link with only an icon in it needs an `aria-label`, so a screen reader can say where it goes.

## 8. Browser tab icon and theme preview

1. Copy `logo.svg` into `public`, delete the old `favicon.svg`, and rename the copy to `favicon.svg`.
2. Replace `cms/screenshot.png` with the one from this chapter, or your own. It should be 1200 x 900 pixels.

## 9. Export and update your theme

In `wp.config.ts`:

```ts
version: '0.7.0',
```

Stop the dev server with **Ctrl + C**, then:

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

If the browser tab still shows the old icon, press **Ctrl + Shift + R** on your site.

To change a social link, go to **Appearance > Theme Options**. An empty box hides that icon.

## Photo credit

The homepage photo is by Alejandro Escamilla on [Unsplash](https://unsplash.com/photos/yC-Yzbqy7PY). It's under the [Unsplash License](https://unsplash.com/license), not the MIT license of this repo.

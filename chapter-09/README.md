# Chapter 9: Menus and links

Add a menu to your header and footer, then change its links from the WordPress dashboard.

**Start from:** your project at the end of [Chapter 8](../chapter-08).

**Finished files:** [site-header.tsx](src/components/site-header.tsx), [layout.tsx](src/app/layout.tsx), [post-card.tsx](src/components/post-card.tsx), [site-footer.tsx](src/components/site-footer.tsx), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.20 and `@forgewp/react` 0.6.10 or later. With older versions, the menu on your site doesn't change when you edit it in WordPress. To update both, run `pnpm update @forgewp/compiler @forgewp/react`.

```bash
pnpm dev
```

## 1. Look at the sample menus

Open `cms/menus.ts`. It has two locations, `primary` for the header and `footer` for the footer. You don't change anything here in this chapter.

You can add a location of your own in the same file. Use any name you like, then show it with `<WpMenu location='your-name' />`:

```js
sidebar: [
  { title: 'About', url: '/about' },
],
```

## 2. Build the header

Create `src/components/site-header.tsx`:

```tsx
import { WpLink, WpMenu, useWpOption } from '@forgewp/react';

export function SiteHeader() {
  const siteName = useWpOption('blogname', 'My First Site');

  return (
    <header className='border-b border-stone-700 bg-[#0f1117] px-5 py-4 text-stone-400'>
      <div className='mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4'>
        <WpLink
          href='/'
          className='font-heading text-lg font-bold text-stone-100'
        >
          {siteName}
        </WpLink>
        <WpMenu
          location='primary'
          ariaLabel='Main menu'
          className='flex flex-wrap gap-6 text-sm'
          linkClassName='hover:text-brand'
        />
      </div>
    </header>
  );
}
```

In `src/app/layout.tsx`, add this above the `SiteFooter` import:

```tsx
import { SiteHeader } from '../components/site-header';
```

Right above `{children}`, add:

```tsx
<SiteHeader />
```

**About** shows "Page not found locally" in the dev server. That's normal: the page is in WordPress, so the link works after you export.

## 3. WpLink, or a normal link?

| Where the link goes | Use |
|---|---|
| A page on your own site | `<WpLink>` |
| Another website, an email address, a download, or a section of the same page | `<a>` |

`<WpMenu>` makes its own links, so you don't have to choose there.

## 4. Upgrade the post card

In `src/components/post-card.tsx`, add this to the import from `@forgewp/react`:

```tsx
WpLink,
```

Change the link around the title to:

```tsx
<WpLink href={link}>{title}</WpLink>
```

## 5. Add the footer menu

In `src/components/site-footer.tsx`, add `WpMenu` to the import:

```tsx
import { useWpOption, useWpThemeMod, WpMenu } from '@forgewp/react';
```

Right above the footer text, add:

```tsx
<WpMenu
  location='footer'
  ariaLabel='Footer menu'
  className='mt-6 flex flex-wrap gap-6'
  linkClassName='hover:text-brand'
/>
```

## 6. Export and update your theme

In `wp.config.ts`:

```ts
version: '0.6.0',
```

Stop the dev server with **Ctrl + C**, then:

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

## 7. Change the menu in WordPress

1. Go to **Appearance > Menus**. At the top, choose **Primary Navigation** and click **Select**.
2. On the left, open **Categories**, tick **News** and click **Add to Menu**.
3. Drag **News** up and drop it just below **Home**, in line with the others. If it moves to the right, it becomes a sub item.
4. Click the arrow next to **Blog**, then **Remove**. The page itself stays.
5. Click the arrow next to **Contact** and change **Navigation Label** to `Get in touch`.
6. Click **Save Menu** and refresh your site.

## 8. Which menu do you see?

| Where | The links come from |
|---|---|
| The dev server | `cms/menus.ts` |
| Your real site | **Appearance > Menus** in WordPress |

ForgeWP uses `cms/menus.ts` to create a menu only when WordPress doesn't have one yet. Exporting again never changes a menu you edited.

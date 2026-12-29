# Chapter 8: Custom fields and site settings

Add a reading time to your posts, then build a footer that can be changed from the WordPress dashboard.

**Start from:** your project at the end of [Chapter 7](../chapter-07).

**Finished files:** [post-card.tsx](src/components/post-card.tsx), [single.tsx](src/app/single.tsx), [site-footer.tsx](src/components/site-footer.tsx), [layout.tsx](src/app/layout.tsx), [site-options.ts](cms/site-options.ts), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.19 or later. If you made your project with an older version, run `pnpm update @forgewp/compiler @forgewp/react` first.

```bash
pnpm dev
```

## 1. Show a custom field

In `src/components/post-card.tsx`, add this to the import from `@forgewp/react`:

```tsx
useWpCustomField,
```

Under the other constants, add:

```tsx
const readTime = useWpCustomField('read_time');
```

Below the excerpt paragraph, add:

```tsx
<p className='mt-3 text-xs font-bold text-stone-100 light:text-slate-950'>
  {readTime} min read
</p>
```

## 2. Show it only when there is one

Still in `post-card.tsx`, put that paragraph inside a check:

```tsx
{readTime && (
  <p className='mt-3 text-xs font-bold text-stone-100 light:text-slate-950'>
    {readTime} min read
  </p>
)}
```

In `src/app/single.tsx`, add `useWpCustomField` to the import and the same `readTime` constant. Then, under `<span>{categories}</span>`, add:

```tsx
{readTime && <span>{readTime} min read</span>}
```

## 3. Build a footer from site settings

Create `src/components/site-footer.tsx`:

```tsx
import { useWpOption, useWpThemeMod } from '@forgewp/react';

export function SiteFooter() {
  const siteName = useWpOption('blogname', 'My First Site');
  const email = useWpOption('contact_email');
  const footerText = useWpThemeMod('footer_text');

  return (
    <footer className='border-t border-stone-700 bg-[#0f1117] px-5 py-10 text-sm text-stone-400'>
      <div className='mx-auto max-w-5xl'>
        <p className='font-heading text-lg font-bold text-stone-100'>
          {siteName}
        </p>
        <a
          href={`mailto:${email}`}
          className='mt-2 inline-block text-brand'
        >
          {email}
        </a>
        <p className='mt-4'>{footerText}</p>
      </div>
    </footer>
  );
}
```

In `src/app/layout.tsx`, add this under the other imports:

```tsx
import { SiteFooter } from '../components/site-footer';
```

Right below `{children}`, add:

```tsx
<SiteFooter />
```

## 4. Add a setting of your own

In `cms/site-options.ts`, add this as the first entry, right after `defineWpOptions({`:

```ts
site_notice: optionText({
  label: 'Site Notice',
  default: 'New posts every Friday.',
}),
```

In `src/components/site-footer.tsx`, add this under the `email` constant:

```tsx
const notice = useWpOption('site_notice');
```

Under the site name paragraph, add:

```tsx
{notice && <p className='mt-1'>{notice}</p>}
```

## 5. Export and update your theme

In `wp.config.ts`:

```ts
version: '0.5.0',
```

Stop the dev server with **Ctrl + C**, then:

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

## 6. Add the field in WordPress

1. Open **My first post**. Click the three dots, then **Preferences > General > Advanced**, and turn on **Custom fields**. Click **Show & Reload Page**.
2. At the bottom of the editor, open **Meta Boxes** by clicking its name.
3. In **Custom Fields**, add the name `read_time` and the value `4`. If Name is a dropdown, click **Enter new** first.
4. Click **Add Custom Field**, then **Save**.

## 7. A friendlier box with ACF

1. Go to **Plugins > Add Plugin**, then find, install and activate **Advanced Custom Fields**. The free version is enough.
2. In **ACF**, add a field group with these values:

| Setting | Value |
|---|---|
| Group title | `Post details` |
| Field type | Number |
| Field label | `Read time` |
| Field name (filled in for you) | `read_time` |
| Location rule | Post Type is equal to Post |

3. Click **Save Changes**, then open **My first post** and change the value. ACF hides the old Custom Fields box, which is normal.

## 8. Change your site settings

| Setting | Where |
|---|---|
| Site Notice, Contact Email | **Appearance > Theme Options** |
| Footer Text | **Appearance > Customize > Site Identity** |
| Site Title | **Settings > General**, or **Site Identity** |

The contact email shows on every page of your site, so use one you're happy to make public.

# Chapter 7: Show your WordPress posts

A new homepage, post cards, and pages for a single post and a category.

**Start from:** your project at the end of [Chapter 6](../chapter-06).

**Finished files:** [page.tsx](src/app/page.tsx), [post-card.tsx](src/components/post-card.tsx), [single.tsx](src/app/single.tsx), [archive.tsx](src/app/archive.tsx), [routes.tsx](src/app/routes.tsx), [globals.css](src/app/globals.css), [wp.config.ts](wp.config.ts)

```bash
pnpm dev
```

## 1. Make the homepage your own

Replace everything in `src/app/page.tsx`. If you changed the old homepage and want to keep it, save a copy outside the project first.

```tsx
import { Hydrate } from '@forgewp/react';
import { FeatureCard } from '../components/feature-card';
import { ThemeHotkey } from '../components/theme-hotkey';

const features = [
  { title: 'Components', text: 'Small pieces you can reuse.' },
  { title: 'Props', text: 'Different content each time.' },
  { title: 'WordPress', text: 'Exported as a normal theme.' },
];

export default function HomePage() {
  return (
    <div className='min-h-screen bg-[#0f1117] px-5 py-20 light:bg-[#f6f5f3]'>
      {/* Press "d" to switch between dark and light */}
      <Hydrate
        id='theme-hotkey'
        trigger='load'
      >
        <ThemeHotkey />
      </Hydrate>

      <div className='mx-auto max-w-5xl'>
        <section>
          <h1 className='font-heading text-5xl font-bold text-stone-100 light:text-slate-950'>
            My first ForgeWP theme.
          </h1>
          <p className='mt-4 max-w-xl text-lg text-stone-400 light:text-stone-600'>
            Notes on building WordPress themes with React.
          </p>
          <div className='mt-10 grid gap-4 sm:grid-cols-3'>
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                text={feature.text}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
```

## 2. Build a post card

Create `src/components/post-card.tsx`:

```tsx
import { useWpTitle, useWpPermalink, useWpExcerpt } from '@forgewp/react';

export function PostCard() {
  const title = useWpTitle();
  const link = useWpPermalink();
  const excerpt = useWpExcerpt();

  return (
    <article className='overflow-hidden rounded-md border border-stone-700 light:border-stone-300'>
      <div className='p-4'>
        <h3 className='mt-2 font-heading text-lg font-bold text-brand'>
          <a href={link}>{title}</a>
        </h3>
        <p className='mt-1 text-sm text-stone-400 light:text-stone-600'>
          {excerpt}
        </p>
      </div>
    </article>
  );
}
```

## 3. List your latest posts

In `src/app/page.tsx`, add `WpQueryLoop` to the first import:

```tsx
import { Hydrate, WpQueryLoop } from '@forgewp/react';
```

Import the card, under the other imports:

```tsx
import { PostCard } from '@/components/post-card';
```

`'../components/post-card'` works too. `@` is a shortcut for the `src` folder.

Right after the closing `</section>`, add:

```tsx
<section className='mt-20'>
  <h2 className='font-heading text-3xl font-bold text-stone-100 light:text-slate-950'>
    Latest posts
  </h2>
  <div className='mt-6 grid gap-4 sm:grid-cols-3'>
    <WpQueryLoop
      postType='post'
      postsPerPage={3}
      orderby='date'
    >
      <PostCard />
    </WpQueryLoop>
  </div>
</section>
```

## 4. Add the image, date and categories

Replace everything in `src/components/post-card.tsx`:

```tsx
import {
  useWpTitle,
  useWpPermalink,
  useWpExcerpt,
  useWpDate,
  useWpTaxonomyList,
  WpImage,
} from '@forgewp/react';

export function PostCard() {
  const title = useWpTitle();
  const link = useWpPermalink();
  const excerpt = useWpExcerpt();
  const date = useWpDate();
  const categories = useWpTaxonomyList('category');

  return (
    <article className='overflow-hidden rounded-md border border-stone-700 light:border-stone-300'>
      <WpImage
        field='featuredImage'
        size='large'
        className='aspect-video w-full object-cover'
      />
      <div className='p-4'>
        <p className='flex justify-between gap-3 text-xs text-stone-400 light:text-stone-600'>
          <span>{date}</span>
          <span>{categories}</span>
        </p>
        <h3 className='mt-2 font-heading text-lg font-bold text-brand'>
          <a href={link}>{title}</a>
        </h3>
        <p className='mt-1 text-sm text-stone-400 light:text-stone-600'>
          {excerpt}
        </p>
      </div>
    </article>
  );
}
```

The sample photos in the dev server load from the internet (picsum.photos). If they look broken, your network may be blocking that site. Your own photos in WordPress aren't affected.

## 5. Design the single post page

Create `src/app/single.tsx`:

```tsx
import {
  WpImage,
  useWpContent,
  useWpDate,
  useWpTaxonomyList,
  useWpTitle,
} from '@forgewp/react';

export default function SinglePage() {
  const title = useWpTitle();
  const content = useWpContent();
  const date = useWpDate();
  const categories = useWpTaxonomyList('category');

  return (
    <div className='min-h-screen bg-[#0f1117] px-5 py-16'>
      <article className='mx-auto max-w-3xl'>
        <h1 className='font-heading text-4xl font-bold text-brand'>{title}</h1>
        <p className='mt-3 flex gap-4 text-sm text-stone-400'>
          <span>{date}</span>
          <span>{categories}</span>
        </p>
        <WpImage
          field='featuredImage'
          size='large'
          className='mt-8 w-full rounded-md'
        />
        <div
          className='prose prose-invert mt-8 max-w-none'
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </article>
    </div>
  );
}
```

In `src/app/routes.tsx`, add `WpQueryLoop` to the import at the top, and import your page:

```tsx
import { Route, Switch, WpLink, WpQueryLoop } from '@forgewp/react';
import * as HomePage from './page';
import SinglePage from './single';
```

In the video, this import has no `WpLink`, because newer projects come with it and the one on screen is a little older. If yours has it, keep it: the "Go back home" link at the bottom of the file uses it.

Then add this route above `{/* Fallback route */}`:

```tsx
{/* Single post preview */}
<Route path='/post/:id'>
  {(params) => (
    <WpQueryLoop
      postType='post'
      postId={Number(params.id)}
    >
      <SinglePage />
    </WpQueryLoop>
  )}
</Route>
```

## 6. Style the post content

Stop the dev server with **Ctrl + C**, then:

```bash
pnpm add -D @tailwindcss/typography
pnpm dev
```

In `src/app/globals.css`, add this under the other `@plugin` line:

```css
@plugin "@tailwindcss/typography";
```

Keep the semicolon at the end. Without it, you get the error "Can't resolve '@tailwindcss/typography...".

## 7. Build the archive page

Create `src/app/archive.tsx`:

```tsx
import { WpQueryLoop, useWpArchiveTitle } from '@forgewp/react';
import { PostCard } from '../components/post-card';

export default function ArchivePage() {
  const heading = useWpArchiveTitle();

  return (
    <div className='min-h-screen bg-[#0f1117] px-5 py-16 light:bg-[#f6f5f3]'>
      <div className='mx-auto max-w-5xl'>
        <h1 className='font-heading text-4xl font-bold text-stone-100 light:text-slate-950'>
          {heading}
        </h1>
        <div className='mt-8 grid gap-4 sm:grid-cols-3'>
          <WpQueryLoop postType='post'>
            <PostCard />
          </WpQueryLoop>
        </div>
      </div>
    </div>
  );
}
```

In `src/app/routes.tsx`, import it under `SinglePage`:

```tsx
import ArchivePage from './archive';
```

Then add this route above `{/* Fallback route */}`:

```tsx
{/* Archive preview */}
<Route
  path='/category/:slug'
  component={ArchivePage}
/>
```

Open `http://localhost:5173/category/news`. The dev server shows all the sample posts for any name. WordPress does the real filtering.

## 8. Export and update your theme

In `wp.config.ts`:

```ts
version: '0.4.0',
```

Stop the dev server with **Ctrl + C**, then:

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

## 9. Edit the post in WordPress

Open **My first post** and add:

- A heading, `What I learned`, and a short list
- A featured image: any wide photo you like
- An excerpt: one sentence about the post

Click **Save**, then look at your homepage, the post, and `/category/news` on your site.

Next: [Chapter 8](../chapter-08)

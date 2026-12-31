# Chapter 13: Design every type of page

Design the page people see at a wrong address, link your lists to older posts, and give Projects their own pages in WordPress.

**Start from:** your project at the end of [Chapter 12](../chapter-12).

**Finished files:** [404.tsx](src/app/404.tsx), [archive.tsx](src/app/archive.tsx), [single-project.tsx](src/app/cpts/single-project.tsx), [archive-project.tsx](src/app/cpts/archive-project.tsx), [routes.tsx](src/app/routes.tsx), [single-project.ts](cms/editables/single-project.ts), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.26 and `@forgewp/react` 0.6.14 or later. To update both, run `pnpm update @forgewp/compiler @forgewp/react`. In WordPress, keep the plugin **Advanced Custom Fields** active, from [Chapter 8](../chapter-08).

## 1. Which file does WordPress use?

| The address leads to | Special file, tried first | General file |
|---|---|---|
| One post | | `single.tsx` |
| One project | `cpts/single-project.tsx` | `single.tsx` |
| A list of posts | | `archive.tsx` |
| The list of projects | `cpts/archive-project.tsx` | `archive.tsx` |
| Nothing | | `404.tsx` |

Specific first, then general.

## 2. Design the 404 page

Make a new file, `src/app/404.tsx`:

```tsx
import { WpLink } from '@forgewp/react';
import { buttonVariants } from '@/components/ui/button';
import { PhotoStrip } from '../components/photo-strip';

export default function NotFoundPage() {
  return (
    <div className='flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-12 overflow-hidden'>
      <div className='flex grow flex-col items-center justify-center px-5 pt-12 text-center'>
        <h1 className='font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em]'>
          Nothing here
        </h1>
        <p className='mt-6 text-lg tracking-tight sm:text-xl'>
          This page was moved, or it never existed.
        </p>
        <WpLink
          href='/'
          className={buttonVariants({ className: 'mt-8' })}
        >
          Back to the homepage
        </WpLink>
      </div>
      <PhotoStrip />
    </div>
  );
}
```

In `src/app/routes.tsx`, `WpLink` was only used by the old 404 text, so replace the first import with:

```tsx
import { Route, Switch, WpQueryLoop } from '@forgewp/react';
```

Below the import of `ArchivePage`, add:

```tsx
import NotFoundPage from './404';
```

At the bottom, replace the whole `Route` under the comment `Fallback route` with:

```tsx
<Route component={withLayout(NotFoundPage)} />
```

```bash
pnpm dev
```

Open `localhost:5173/any-word`.

## 3. Link to older posts

In `src/app/archive.tsx`, replace the first import with:

```tsx
import { WpPagination, WpQueryLoop, useWpArchiveTitle } from '@forgewp/react';
import { buttonVariants } from '@/components/ui/button';
```

Below the `div` that holds the posts, add:

```tsx
<WpPagination
  className='mt-20 flex justify-center gap-3'
  linkClassName={buttonVariants({ variant: 'outline' })}
/>
```

Open `localhost:5173/category/engineering` and scroll to the bottom.

## 4. Create the project page

A **custom post type** is a type of content next to Posts and Pages. Your starter project already has one, called `project`. Its designs go in `src/app/cpts`.

Leave the dev server running, and open a second terminal:

```bash
pnpm forgewp make:single project
```

```bash
pnpm forgewp make:editable SingleProject --fields=client_name:text,year:text
```

In `cms/editables/single-project.ts`, change the label and the defaults:

```ts
export const editable = defineEditable({
  client_name: text({
    label: 'Client',
    default: 'My own project',
  }),
  year: text({
    label: 'Year',
    default: '2026',
  }),
});
```

## 5. Design the project page

Replace everything in `src/app/cpts/single-project.tsx` with:

```tsx
import {
  WpImage,
  useWpContent,
  useWpMeta,
  useWpTaxonomyList,
  useWpTitle,
} from '@forgewp/react';
import { defaults } from '../../../cms/editables/single-project';
import { AboutRow } from '@/components/about-row';

export default function SingleProject() {
  const title = useWpTitle();
  const content = useWpContent();
  const client = useWpMeta('client_name', defaults.client_name);
  const year = useWpMeta('year', defaults.year);
  const types = useWpTaxonomyList('project_type');

  return (
    <article className='px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='text-center font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance'>
        {title}
      </h1>
      <WpImage
        field='featuredImage'
        size='full'
        className='mt-16 max-h-[85svh] w-full object-cover'
      />
      <div className='mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20'>
        <div>
          <AboutRow title='Client'>{client}</AboutRow>
          <AboutRow title='Year'>{year}</AboutRow>
          <AboutRow title='Type'>{types}</AboutRow>
        </div>
        <div
          className='prose prose-xl prose-neutral dark:prose-invert'
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </article>
  );
}
```

Open `localhost:5173/project/1`.

## 6. Design the list of projects

Make a new file, `src/app/cpts/archive-project.tsx`:

```tsx
import {
  WpImage,
  WpLink,
  WpQueryLoop,
  useWpMeta,
  useWpPermalink,
  useWpTitle,
} from '@forgewp/react';
import { defaults } from '../../../cms/editables/single-project';

function ProjectRow() {
  const title = useWpTitle();
  const link = useWpPermalink();
  const client = useWpMeta('client_name', defaults.client_name);
  const year = useWpMeta('year', defaults.year);

  return (
    <article className='group relative grid items-end gap-6 md:grid-cols-[2fr_1fr]'>
      <div className='aspect-video overflow-hidden bg-muted'>
        <WpImage
          field='featuredImage'
          size='full'
          className='size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]'
        />
      </div>
      <div>
        <h2 className='font-heading text-4xl font-semibold tracking-[-0.04em]'>
          <WpLink
            href={link}
            className='after:absolute after:inset-0'
          >
            {title}
          </WpLink>
        </h2>
        <p className='mt-3 text-lg tracking-tight text-muted-foreground'>
          {client}, {year}
        </p>
      </div>
    </article>
  );
}

export default function ProjectList() {
  return (
    <div className='min-h-screen px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='text-center font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em]'>
        Projects
      </h1>
      <div className='mt-20 grid gap-20'>
        <WpQueryLoop postType='project'>
          <ProjectRow />
        </WpQueryLoop>
      </div>
    </div>
  );
}
```

In `src/app/routes.tsx`, below the import of `NotFoundPage`, add:

```tsx
import ProjectList from './cpts/archive-project';
```

Above the comment `Fallback route`, add:

```tsx
{/* Project list preview */}
<Route
  path='/projects'
  component={withLayout(ProjectList)}
/>
```

Open `localhost:5173/projects`.

There is also a command that makes a simple list for you to start from: `pnpm forgewp make:archive project`. You don't need it here, because you just made the file yourself.

## 7. Change how the post type is set up

Without any settings, Projects works, but its address is `/project` and its icon is the same pin that Posts has. To change that, add this to `wp.config.ts`, below the `favicon` line:

```ts
postTypes: {
  project: {
    icon: 'dashicons-portfolio',
    rewrite: { slug: 'projects' },
  },
},
```

- `project` is the name of the type. It matches your files, `single-project.tsx` and `archive-project.tsx`.
- `icon` is the picture in the dashboard menu. Pick another one from the [Dashicons list](https://developer.wordpress.org/resource/dashicons/).
- `slug` is the word in the address, so the list is at `/projects`.

Files in `cpts` decide how a type **looks**. `postTypes` decides how it's **set up**. If you are happy with the defaults, leave `postTypes` out.

Then change the version:

```ts
version: '0.10.0',
```

In the terminal that runs the dev server, press **Ctrl + C**, then:

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

## 8. Add your first project

In the dashboard, open **Projects** and click the add button.

- **Title:** `Cake shop website`
- **Text:** `A small site for a bakery in Lagos. People can see the menu, find the shop and order a cake for the weekend.`
- **Client**, under **Meta Boxes**: `Corner Bakery`
- **Set featured image:** a wide photo
- **Project Types:** add `Websites`

Click **Publish**, then **View Project**. The sample projects from your computer are not sent to WordPress.

## 9. Blog, menu and a wrong address

- **Blog:** open **Settings**, then **Reading**. Set **Posts page** to **Blog** and save. WordPress can't tell from a page's name that it should list your posts, so you choose it here.
- **Older posts:** on the same screen, set the number of posts to 1, save, and open your blog. Click **Older posts**, then set the number back to 10.
- **Menu:** open **Appearance**, then **Menus**. Add the **Blog** page, then a **Custom Link** with the URL `/projects/` and the text `Projects`. If your site is in a subfolder, use the full address.
- **One project type:** `/project_type/websites/` has no special file, so WordPress uses `archive.tsx`. To give it its own design, see step 10.
- **Wrong address:** open any address that doesn't exist to see your 404 page.

## 10. Extra: design the page of one project type

This step isn't in the video. Do it if you want `/project_type/websites/` to look like your list of projects.

In `src/app/cpts/archive-project.tsx`, add `export` in front of `ProjectRow`, so another file can use it:

```tsx
export function ProjectRow() {
```

Make a new file, `src/app/taxonomy-project_type.tsx`. It goes directly in `src/app`, because ForgeWP doesn't use it in `cpts`:

```tsx
import { WpPagination, WpQueryLoop, useWpArchiveTitle } from '@forgewp/react';
import { buttonVariants } from '@/components/ui/button';
import { ProjectRow } from './cpts/archive-project';

export default function ProjectTypePage() {
  const heading = useWpArchiveTitle('Project Type: Websites');

  return (
    <div className='min-h-screen px-5 py-20 sm:px-10 sm:pt-32'>
      <h1 className='text-center font-heading text-[clamp(3rem,8vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance'>
        {heading}
      </h1>
      <div className='mt-20 grid gap-20'>
        <WpQueryLoop postType='project'>
          <ProjectRow />
        </WpQueryLoop>
      </div>
      <WpPagination
        className='mt-20 flex justify-center gap-3'
        linkClassName={buttonVariants({ variant: 'outline' })}
      />
    </div>
  );
}
```

In `src/app/routes.tsx`, below the import of `ProjectList`, add:

```tsx
import ProjectTypePage from './taxonomy-project_type';
```

Above the comment `Fallback route`, add:

```tsx
{/* Project type preview */}
<Route
  path='/project_type/:slug'
  component={withLayout(ProjectTypePage)}
/>
```

Open `localhost:5173/project_type/websites`. The preview shows all your sample projects and always the same heading. After you export and upload the theme, WordPress shows only the projects of that type, with the right heading.

| File in `src/app` | WordPress uses it for |
|---|---|
| `taxonomy-project_type-websites.tsx` | Only Websites |
| `taxonomy-project_type.tsx` | Every project type |
| `taxonomy.tsx` | Project types and technologies |
| `archive.tsx` | Everything without its own file, and post categories and tags |

Specific first, then general. One general file is usually enough.

# Chapter 11: Ready-made components

Add shadcn's button, card and separator with one command, make them yours, and give the site a completely new look.

**Start from:** your project at the end of [Chapter 10](../chapter-10).

**To copy in step 3:** [start/src](start/src)

**Finished files:** [button.tsx](src/components/ui/button.tsx), [card.tsx](src/components/ui/card.tsx), [separator.tsx](src/components/ui/separator.tsx), [about-row.tsx](src/components/about-row.tsx), [feature-card.tsx](src/components/feature-card.tsx), [phone-menu.tsx](src/components/phone-menu.tsx), [site-header.tsx](src/components/site-header.tsx), [page.tsx](src/app/page.tsx), [wp.config.ts](wp.config.ts)

This chapter needs `@forgewp/compiler` 0.6.22 or later. Older versions add an older kind of shadcn component, which doesn't match this code. To update, run `pnpm update @forgewp/compiler`.

## 1. Add three components

In `wp.config.ts`, change `style`, so new components get sharp corners:

```ts
style: 'forgewp', // "forgewp" (sharp corners) or "shadcn" (smooth modern curves)
```

Then:

```bash
pnpm forgewp add button card separator
```

The three files are now in `src/components/ui`. They are yours, so you can change any line.

## 2. Make the card yours

In `src/components/ui/card.tsx`, change the first line of classes in `Card` to:

```tsx
"flex flex-col gap-4 text-card-foreground",
```

Then delete `px-6` in `CardHeader`, `CardContent` and `CardFooter`.

## 3. Bring in the new look

**Stop the dev server first** (Ctrl + C). If it keeps running while you copy, it can miss the new colours, and the page looks broken until you start it again.

1. On the [front page of this repo](..), click **Code**, then **Download ZIP**, and unzip it.
2. Open `chapter-11/start`, and copy its `src` folder over the `src` folder in your project. Choose to replace the files.

This replaces your homepage, header, footer, post card, post page, category page and `globals.css`, so your own changes in those files are gone. Everything else in `src` stays.

The design uses one font, Inter Tight. In `wp.config.ts`, use find and replace (Ctrl + H):

- `Outfit` becomes `Inter Tight`, 3 times
- `Space Grotesk` becomes `Inter Tight`, 3 times

`googleFonts` now has Inter Tight twice. Delete the second one, so this is left:

```ts
googleFonts: [
  'Inter Tight:wght@300;400;500;600;700',
  'Lora:ital,wght@0,400;0,500;1,400',
],
```

```bash
pnpm dev
```

Press **D** on the page to switch between light and dark. The colours are in `src/app/globals.css`: `:root` holds the light ones, `.dark` the dark ones.

## 4. Build a row with children

`children` is whatever you write between the opening and the closing tag. Create `src/components/about-row.tsx`:

```tsx
import type { ReactNode } from 'react';
import { Separator } from '@/components/ui/separator';

interface AboutRowProps {
  title: string;
  children: ReactNode;
}

export function AboutRow({ title, children }: AboutRowProps) {
  return (
    <div>
      <Separator />
      <div className='grid gap-2 py-7 sm:grid-cols-[1fr_2fr] sm:gap-6'>
        <h3 className='text-muted-foreground'>{title}</h3>
        <p className='text-xl leading-snug tracking-tight'>{children}</p>
      </div>
    </div>
  );
}
```

In `src/app/page.tsx`, below the first import, add:

```tsx
import { AboutRow } from '../components/about-row';
```

Replace the comment `{/* The rows go here */}` with:

```tsx
<AboutRow title='What it is'>
  A blog, and the theme it runs on. I am building both from an empty
  folder.
</AboutRow>
<AboutRow title='How it is made'>
  React components and Tailwind CSS, exported as a normal WordPress
  theme with ForgeWP.
</AboutRow>
<AboutRow title='Who it is for'>
  Anyone who wants to make their own WordPress theme and understand
  every file in it.
</AboutRow>
```

## 5. Build a photo card with slots

A slot is one of several places you can fill in a component. Replace `src/components/feature-card.tsx` with:

```tsx
import type { ReactNode } from 'react';
import { WpIcon } from '@forgewp/react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface FeatureCardProps {
  icon: string;
  title: string;
  text: string;
  children: ReactNode;
}

export function FeatureCard({ icon, title, text, children }: FeatureCardProps) {
  return (
    <Card className='relative aspect-[4/5] justify-between overflow-hidden p-6 text-white'>
      <CardContent className='absolute inset-0'>
        {children}
        <div className='absolute inset-0 bg-linear-to-b from-black/75 via-transparent to-black/75' />
      </CardContent>
      <CardHeader className='relative'>
        <CardTitle className='text-2xl tracking-tight'>{title}</CardTitle>
        <CardAction>
          <WpIcon
            name={icon}
            className='size-6'
          />
        </CardAction>
      </CardHeader>
      <CardDescription className='relative text-lg text-white'>
        {text}
      </CardDescription>
    </Card>
  );
}
```

Your editor now shows an error in `src/app/page.tsx`: `children` is missing. Give each card its photo. On `<FeatureCard>`, replace the `/>` below `text={feature.text}` with:

```tsx
>
  <WpImage
    src={feature.photo}
    alt=''
    className='size-full object-cover'
  />
</FeatureCard>
```

## 6. A full-page menu for phones

Create `src/components/phone-menu.tsx`:

```tsx
import { WpIcon, WpMenu } from '@forgewp/react';
import { Button } from '@/components/ui/button';

export function PhoneMenu() {
  return (
    <div className='justify-self-end md:hidden'>
      <Button
        variant='ghost'
        size='icon'
        popoverTarget='phone-menu'
        aria-label='Open menu'
        className='-mr-2'
      >
        <WpIcon
          name='menu'
          className='size-6'
        />
      </Button>

      <div
        id='phone-menu'
        popover='auto'
        className='phone-menu bg-background text-foreground'
      >
        <Button
          variant='ghost'
          size='icon'
          popoverTarget='phone-menu'
          popoverTargetAction='hide'
          aria-label='Close menu'
          className='absolute top-4 right-3'
        >
          <WpIcon
            name='x'
            className='size-6'
          />
        </Button>
        <WpMenu
          location='primary'
          ariaLabel='Phone menu'
          className='flex min-h-full flex-col justify-center gap-5 px-5 py-20'
          linkClassName='font-heading text-5xl font-semibold tracking-[-0.04em]'
        />
      </div>
    </div>
  );
}
```

`popover` is built into the browser, so the menu opens and closes without any code of your own.

In `src/components/site-header.tsx`, above the logo import, add:

```tsx
import { PhoneMenu } from './phone-menu';
```

Below the paragraph with "Press D", add:

```tsx
<PhoneMenu />
```

Make your browser window narrow to see the menu icon.

## 7. Export and update your theme

In `wp.config.ts`:

```ts
version: '0.8.0',
```

Stop the dev server with **Ctrl + C**, then:

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

A post without a photo now shows an empty box. To fill it, open the post in WordPress, click **Set featured image**, choose a photo, and save.

## Photo credits

The photos are under the [Unsplash License](https://unsplash.com/license), not the MIT license of this repo.

| Photo | By | From |
|---|---|---|
| [glass-roof.jpg](start/src/assets/glass-roof.jpg) | Mika Ruusunen | [Unsplash](https://unsplash.com/photos/ypVM8PnygUo) |
| [dune.jpg](start/src/assets/dune.jpg) | Fabio Rose | [Unsplash](https://unsplash.com/photos/HJSIZsC4te8) |
| [typewriter.jpg](start/src/assets/typewriter.jpg) | Florian Klauer | [Unsplash](https://unsplash.com/photos/mk7D-4UCfmg) |
| [orange-dune.jpg](start/src/assets/orange-dune.jpg) | Luca Zanon | [Unsplash](https://unsplash.com/photos/aViOQZzikVs) |
| [staircase.jpg](start/src/assets/staircase.jpg) | Len dela Cruz | [Unsplash](https://unsplash.com/photos/ScEKf8u7y-c) |
| [alarm-clock.jpg](start/src/assets/alarm-clock.jpg) | Sonja Langford | [Unsplash](https://unsplash.com/photos/eIkbSc3SDtI) |
| [arch.jpg](start/src/assets/arch.jpg) | Logan Troxell | [Unsplash](https://unsplash.com/photos/DsQmBlbywJ8) |
| [tools.jpg](start/src/assets/tools.jpg) | Todd Quackenbush | [Unsplash](https://unsplash.com/photos/IClZBVw5W5A) |
| [hangers.jpg](start/src/assets/hangers.jpg) | Jeff Sheldon | [Unsplash](https://unsplash.com/photos/Lj1S1_KD61k) |
| [bridge.jpg](start/src/assets/bridge.jpg) | Calvin Chin | [Unsplash](https://unsplash.com/photos/LH9u2Us4T7A) |
| [desk.jpg](start/src/assets/desk.jpg) | Breather | [Unsplash](https://unsplash.com/photos/DEdM9Vs6s8w) |

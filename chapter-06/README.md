# Chapter 6: Tailwind CSS and your theme's colours

Read Tailwind class names, then change your brand colour in one place.

**Start from:** your project at the end of [Chapter 5](../chapter-05).

**Finished files:** [feature-card.tsx](src/components/feature-card.tsx), [wp.config.ts](wp.config.ts)

```bash
pnpm dev
```

## Class names from the video

| Class | What it does |
|---|---|
| `p-4` | Padding on all sides, 4 steps = 1rem = 16px |
| `mt-1` | A small margin on top |
| `rounded-md` | Medium rounded corners |
| `text-sm` | Small text |
| `border-stone-700` | A fairly dark grey border |
| `sm:grid-cols-3` | Three columns, from 640px wide |
| `hover:text-forgewp` | ForgeWP orange, when the mouse is over it |
| `light:border-stone-300` | A lighter border, in light mode |

## 1. Use your brand colour

In `src/components/feature-card.tsx`, change the `h2` line:

```tsx
<h2 className='font-bold text-stone-100 light:text-slate-950'>{title}</h2>
```

to:

```tsx
<h2 className='font-heading font-bold text-brand'>{title}</h2>
```

The card titles turn red, the starter's brand colour.

## 2. Change the colour

In `wp.config.ts`, find **Brand Primary** in the palette:

```ts
{ name: 'Brand Primary', slug: 'brand', color: '#ff000c' },
```

Change the colour code to the teal from the video:

```ts
{ name: 'Brand Primary', slug: 'brand', color: '#14b8a6' },
```

## 3. See it in WordPress

In `wp.config.ts`, change the version:

```ts
version: '0.3.0',
```

Stop the dev server with **Ctrl + C**, then:

```bash
pnpm export
```

Upload the zip and click **Replace installed with uploaded**, as in [Chapter 2](../chapter-02).

To find the colour in the editor, go to **Posts > Add Post**, type a paragraph, and open **Typography > Color** on the right. The first swatch is **Brand Primary**.

Next: [Chapter 7](../chapter-07)

# Chapter 5: React basics

Build a card component, give it props, and show a list of cards on your homepage.

**Start from:** your project at the end of [Chapter 4](../chapter-04).

**Finished files:** [feature-card.tsx](src/components/feature-card.tsx), [page.tsx](src/app/page.tsx)

```bash
pnpm dev
```

## 1. Build your first component

Create `src/components/feature-card.tsx`:

```tsx
export function FeatureCard() {
  return (
    <div className='rounded-md border border-stone-700 p-4 light:border-stone-300'>
      <h2 className='font-bold text-stone-100 light:text-slate-950'>Components</h2>
      <p className='mt-1 text-sm text-stone-400 light:text-stone-600'>Small pieces you can reuse.</p>
    </div>
  );
}
```

## 2. Use it on your homepage

In `src/app/page.tsx`, add this under the other imports:

```tsx
import { FeatureCard } from '../components/feature-card';
```

Find the paragraph that says "Edit src/app/page.tsx". Just above it, add:

```tsx
<div className='mt-10 grid gap-4 sm:grid-cols-3'>
  <FeatureCard />
  <FeatureCard />
  <FeatureCard />
</div>
```

## 3. Props

Replace everything in `src/components/feature-card.tsx`:

```tsx
interface FeatureCardProps {
  title: string;
  text: string;
}

export function FeatureCard({ title, text }: FeatureCardProps) {
  return (
    <div className='rounded-md border border-stone-700 p-4 light:border-stone-300'>
      <h2 className='font-bold text-stone-100 light:text-slate-950'>{title}</h2>
      <p className='mt-1 text-sm text-stone-400 light:text-stone-600'>{text}</p>
    </div>
  );
}
```

VS Code now underlines the three cards in `page.tsx`, because `title` and `text` are missing. Replace the three cards with:

```tsx
<FeatureCard title='Components' text='Small pieces you can reuse.' />
<FeatureCard title='Props' text='Different content each time.' />
<FeatureCard title='WordPress' text='Exported as a normal theme.' />
```

## 4. A list of cards

In `page.tsx`, add this above `export default function HomePage() {`:

```tsx
const features = [
  { title: 'Components', text: 'Small pieces you can reuse.' },
  { title: 'Props', text: 'Different content each time.' },
  { title: 'WordPress', text: 'Exported as a normal theme.' },
];
```

Then replace the three cards with:

```tsx
{features.map((feature) => (
  <FeatureCard
    key={feature.title}
    title={feature.title}
    text={feature.text}
  />
))}
```

The heading in the finished [page.tsx](src/app/page.tsx) says "My first ForgeWP theme." Yours may still say "Now running on WordPress." from Chapter 2. Either is fine.

## 5. See what ForgeWP makes of it

Stop the dev server with **Ctrl + C**, then:

```bash
pnpm export
```

Open `.forgewp/out/my-first-theme/forgewp-static/content.html`, press **Alt + Z** to wrap the lines, and search for `Small pieces`. Your component is now plain HTML.

Next: [Chapter 6](../chapter-06)

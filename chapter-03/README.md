# Chapter 3: Tour your ForgeWP project

Learn what each folder is for, then change one setting and follow it to WordPress.

**Start from:** your project at the end of [Chapter 2](../chapter-02).

## The four parts of a project

| Part | Where | Do you edit it? |
|---|---|---|
| Your code | `src/` | Yes |
| Stand-in content for the dev server | `cms/` | Yes |
| Settings | `wp.config.ts` and the other files in the main folder | Yes, mostly `wp.config.ts` |
| Generated output | `.forgewp/`, `dist/`, `node_modules/` | Never |

Two warnings from the video:

- Pick your `slug` in `wp.config.ts` early, then leave it alone. If it changes after you install the theme, WordPress treats it as a different theme.
- `pnpm fresh` resets the project and permanently deletes pages, blocks and components you made.

## Change the version

In `wp.config.ts`, change:

```ts
version: "0.1.0",
```

to:

```ts
version: "0.2.0",
```

Then export:

```bash
pnpm export
```

Open `.forgewp/out/my-first-theme/style.css`. The header now says `Version: 0.2.0`.

Upload the zip as in [Chapter 2](../chapter-02). WordPress shows 0.1.0 next to 0.2.0. Click **Replace installed with uploaded**.

Next: [Chapter 4](../chapter-04)

# Chapter 2: Export your theme and install it on WordPress

Turn your project into a WordPress theme zip, install it, and ship a change.

**Start from:** your project at the end of [Chapter 1](../chapter-01).

## 1. Export

In the project folder:

```bash
pnpm export
```

Your theme is `.forgewp/my-first-theme.zip`. The zip that ends in `companion` isn't needed for this series' site. Everything in `.forgewp` is rebuilt on each export, so never edit it by hand.

## 2. Get a WordPress site

Use a test site with WordPress 6.6 or newer, or make one with [Local](https://localwp.com):

1. Click **+**, then **Create a new site**.
2. Name it `forge-test`.
3. Keep **Preferred**.
4. Choose a username and password, and write them down.
5. Click **Add Site**, and wait for the green dot.

## 3. Install the theme

1. In WordPress, go to **Appearance > Themes > Add Theme > Upload Theme**.
2. Choose `my-first-theme.zip`. To find it quickly, right-click it in VS Code and choose **Copy Path**, then paste the path into the file window.
3. Click **Install Now**, then **Activate**.

## 4. Ship a change

In `src/app/page.tsx`, change the last line of the heading to:

```tsx
<span className="text-forgewp">Now running on WordPress.</span>
```

Save, then export again:

```bash
pnpm export
```

Upload the new zip the same way, and click **Replace installed with uploaded**. On a real site, back up first.

Every later update works like this: **edit, export, upload, replace**.

Next: [Chapter 3](../chapter-03)

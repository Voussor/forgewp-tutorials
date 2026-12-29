# Chapter 1: Your first ForgeWP theme

Create a project, start the dev server and make your first change. You don't need WordPress yet.

## 1. Check your tools

```bash
node -v
```

You need 22.18 or later in the 22 line, or 24.11 or later. If yours is older, install the LTS version from [nodejs.org](https://nodejs.org), then close VS Code completely and open it again.

```bash
npm install -g pnpm
pnpm -v
```

## 2. Create the project

`Projects` is the folder the video uses. Any folder works.

```bash
cd Projects
pnpm dlx create-forgewp my-first-theme
```

With npm instead: `npx create-forgewp my-first-theme`

| Question | Answer in the video |
|---|---|
| Theme name | Press Enter |
| Framework | React |
| Language | TypeScript |
| Style preset | Shadcn |
| Add-ons | Keep the defaults (WooCommerce ticked) |
| Install dependencies now? | Yes |
| Package manager | pnpm |

## 3. Start the dev server

In VS Code, choose **File > Open Folder** and pick `my-first-theme`. Open the terminal with **Ctrl + backtick** (the key below Escape) and run:

```bash
pnpm dev
```

Your browser opens `http://localhost:5173`. If that port is busy, use the address your terminal shows.

## 4. Your first change

In `src/app/page.tsx`, find this line in the main heading:

```tsx
<span className="text-forgewp">WordPress power.</span>
```

Change it to:

```tsx
<span className="text-forgewp">My first ForgeWP theme.</span>
```

Save, and look at the browser. Click the page and press **D** to switch between dark and light.

To stop the dev server, press **Ctrl + C** in the terminal.

Next: [Chapter 2](../chapter-02)

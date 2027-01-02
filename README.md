# ForgeWP Tutorials

The code for the **ForgeWP video series** by [Voussor](https://voussor.com), one folder per chapter. The series starts from an empty folder and builds a real WordPress theme with React and Tailwind CSS.

Every chapter folder has a `README.md` with each command and each piece of code from the video, in the order you need it. From Chapter 5 on, the folder also holds the finished files, in the same place they have in your project.

## Chapters

| Chapter | What you do | Finished files |
|---|---|---|
| [1. Your first ForgeWP theme](chapter-01) | Create a project, start the dev server, make your first change | |
| [2. Export and install on WordPress](chapter-02) | Turn the project into a theme zip and install it | |
| [3. Tour your project](chapter-03) | Learn what each folder is for, change the theme version | |
| [4. WordPress basics](chapter-04) | Write a post and see which template shows it | |
| [5. React basics](chapter-05) | Build a card component with props and a list | [src](chapter-05/src) |
| [6. Tailwind CSS and your colours](chapter-06) | Read class names, change your brand colour | [src](chapter-06/src), [wp.config.ts](chapter-06/wp.config.ts) |
| [7. Show your WordPress posts](chapter-07) | New homepage, post cards, single post and archive pages | [src](chapter-07/src), [wp.config.ts](chapter-07/wp.config.ts) |
| [8. Custom fields and site settings](chapter-08) | Reading time, a footer, settings in the dashboard | [src](chapter-08/src), [cms](chapter-08/cms), [wp.config.ts](chapter-08/wp.config.ts) |
| [9. Menus and links](chapter-09) | A header and footer menu you can change from the dashboard | [src](chapter-09/src), [wp.config.ts](chapter-09/wp.config.ts) |
| [10. Images, icons and logos](chapter-10) | A logo, a photo, icons, social links and your own tab icon | [src](chapter-10/src), [public](chapter-10/public), [cms](chapter-10/cms), [wp.config.ts](chapter-10/wp.config.ts) |
| [11. Ready-made components](chapter-11) | shadcn components, children and slots, a new design and a phone menu | [start](chapter-11/start), [src](chapter-11/src), [wp.config.ts](chapter-11/wp.config.ts) |
| [12. Edit your pages in WordPress](chapter-12) | Editable homepage text, an About page and page templates | [src](chapter-12/src), [cms](chapter-12/cms), [wp.config.ts](chapter-12/wp.config.ts) |
| [13. Design every type of page](chapter-13) | A 404 page, links to older posts, and project pages | [src](chapter-13/src), [cms](chapter-13/cms), [wp.config.ts](chapter-13/wp.config.ts) |
| [14. Build your first block](chapter-14) | A callout block with text you type in place and an icon you choose | [src](chapter-14/src), [wp.config.ts](chapter-14/wp.config.ts) |
| [15. Turn your components into blocks](chapter-15) | Blocks made from components, block previews and a page built with ForgeWP Builder | [src](chapter-15/src), [cms](chapter-15/cms), [wp.config.ts](chapter-15/wp.config.ts) |
| [16. Build bigger blocks](chapter-16) | Photos the writer can choose, a row of cards that can grow, and a homepage made with one block | [src](chapter-16/src), [cms](chapter-16/cms), [wp.config.ts](chapter-16/wp.config.ts) |

## What you need

- **Node.js** 22.18 or later in the 22 line, or 24.11 or later. Check with `node -v`.
- **pnpm**. Install it with `npm install -g pnpm`.
- A code editor. The videos use VS Code.
- From Chapter 2, a **WordPress test site**, version 6.6 or newer. [Local](https://localwp.com) is free and runs on your computer.

## Using the finished files

- The chapters build on each other, and each folder holds only the files that chapter changed. This isn't a full project, so there is nothing to install here. Start with [Chapter 1](chapter-01).
- If something doesn't work, compare your file with the one in the chapter folder, or copy it over yours.
- To jump ahead, create a project as in Chapter 1, then copy in the files from Chapter 5, then 6, and so on, up to the chapter before the one you want. From Chapter 7 on, also run `pnpm add -D @tailwindcss/typography`. For Chapter 11, copy in the files from `start`, then the finished files, and run `pnpm add cn radix-ui`.
- Replacing a file also removes your own changes in it, such as your theme's name in `wp.config.ts`.

**Quotes and line breaks may look different from yours.** The videos use an editor that formats files on save, so `"text"` becomes `'text'` and long lines are split. Both work the same.

## Links

- [ForgeWP documentation](https://forgewp.dev/docs)
- [ForgeWP on GitHub](https://github.com/El-dorado01/ForgeWP)

## License

[MIT](LICENSE). You are free to use this code in your own projects.

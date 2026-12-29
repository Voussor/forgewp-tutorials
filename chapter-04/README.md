# Chapter 4: WordPress basics

Themes, posts and pages, and how WordPress picks a template. There's no code to write in this chapter.

**Start from:** your theme from [Chapter 3](../chapter-03), installed and active.

## Write your first post

Later chapters use this post, so keep the title and category the same.

1. Go to **Posts > Add Post**.
2. Title: `My first post`
3. Text: `This post lives in WordPress, not in my code.`
4. On the right, in the **Post** tab, open **Categories**, click **Add Category**, and add `News`.
5. Click **Publish**, then **Publish** again.

## See which template WordPress picks

| Open this | Template |
|---|---|
| Your homepage | `front-page.php` |
| My first post | `single.php` |
| **Posts > Categories > News > View** | `archive.php` |
| **Pages > Sample Page > View** | `page.php` |
| Your site address plus `/this-page-does-not-exist` | `404.php` |
| The About page | The "Coming Next" page template |

If the last address doesn't show your theme's 404 page, go to **Settings > Permalinks**, choose **Post name** and save.

## Where your React files fit

| File in `src/app` | Becomes |
|---|---|
| `page.tsx` | `front-page.php` and `index.php` |
| `single.tsx` | `single.php` |
| `archive.tsx` | `archive.php` |
| `404.tsx` | `404.php` |

You only have `page.tsx` so far. ForgeWP writes simple defaults for the rest.

Next: [Chapter 5](../chapter-05)

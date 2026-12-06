# Blog posts

One JSON file per article: `content/blog/YYYY-MM-DD-<slug>.json`. Images go in `public/blog/<slug>/`.
`npm run build` regenerates `content/blog/index.json` (the homepage shows the newest 3), the sitemap and `/rss.xml` automatically.

## Fields

| Field | Rules |
| --- | --- |
| `slug` | lowercase, hyphens, 3–7 words, contains the main keyword. Never change it after publishing. |
| `date` | `YYYY-MM-DD` (IST publish date). `updated` (optional) when an article is revised. |
| `title` | The H1. Clear, specific, under ~75 characters. |
| `seoTitle` | The `<title>` tag. 50–60 characters, main keyword near the start. No site name. |
| `description` | Meta description. 140–155 characters, plain text, says what the reader gets. |
| `tags` | 3–5 specific topic tags (e.g. "Linux kernel", "Supply-chain security"). |
| `carousel` | Optional: the matching file name in `public/carousels/` for the same day's LinkedIn carousel. |
| `cover` | `{src, og, width: 1200, height: 630, alt}` — `src` is the `.webp`, `og` the `.jpg` twin. |
| `intro` | 1–2 short paragraphs. |
| `sections` | 4–6 items: `{h, ps[], bullets?[], code?, image?}`. `h` is an H2 phrased the way people search. |
| `image` | `{src, width, height, alt, caption}` — alt describes what the image shows. |
| `takeaway` | One paragraph in Himanshu's voice. |
| `sources` | `[{name, url}]`, primary sources first. Every fact in the article must trace to one. |

Text fields support `**bold**`, `` `code` `` and `[links](https://… or /path)`. Nothing else is rendered.

## Images

Write a spec and run `python3 scripts/blog_image.py spec.json` (kinds: `cover`, `list`, `flow`; see the script header).
One cover plus 1–2 figures per article. Original text and shapes only: no logos, no photos of people, no copyrighted images.

## Opening hook (required)

The first 1–2 sentences must make the reader curious enough to keep reading: a sharp question aimed at them ("Have you ever…?", "What if…?") or a "you" moment they recognise from their own life or work, tied to the article's real point. Keep it honest: no clickbait, no fear-mongering, nothing the article doesn't pay off. The main keyword still appears in the first paragraph.

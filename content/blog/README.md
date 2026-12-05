# How to add a blog post

Every blog post is one Markdown (`.md`) file in this folder. When the file is committed to the `main` branch on GitHub, Vercel rebuilds the site. The post then goes live within a few minutes at `https://removepest.in/blog/<file-name>`.

You do not need to touch any code. The blog list, category pages, sitemap, RSS feed, Google structured data, related posts and links from service and area pages all update automatically.

## Quickest way: the GitHub website

1. Open the repository on GitHub and go to the `content/blog` folder.
2. Open `_template.md`, click **Copy raw file**, then go back to the folder.
3. Click **Add file → Create new file**.
4. Name the file after the URL you want, using lowercase letters, numbers and hyphens only. For example, `silverfish-in-cupboards.md`.
5. Paste the template and fill in the fields between the two `---` lines.
6. Write the post below the second `---`.
7. Delete the line `draft: true`, or the post will stay hidden.
8. Click **Commit changes** and commit directly to `main`.
9. Wait a few minutes, then open `https://removepest.in/blog/your-file-name`.

To edit a post later, open its file on GitHub, click the pencil icon, make your change and commit. If the change is a real content update, add an `updated: YYYY-MM-DD` line.

## Adding a picture

Upload the image to `public/images/blog/` (**Add file → Upload files**). Use a `.jpg` or `.webp` about 1200 × 630 pixels and under 300 KB. Then add it to the post:

```yaml
image: /images/blog/your-picture.jpg
imageAlt: Short description of what the picture shows
```

You can also place an image inside the text: `![What the picture shows](/images/blog/your-picture.jpg)`.

## Writing posts that help people (and therefore rank)

Search engines and AI assistants reward pages that genuinely answer a question better than other pages do. Some things that help:

- **One clear question per post.** "Why do I see cockroaches after pest control?" is better than "All about cockroaches".
- **Answer it in the first paragraph**, then explain.
- **Write from real experience.** Describe what technicians actually find in Mumbai buildings: drains in older societies, PG bed bugs, termites in modular kitchens. First-hand detail is what other websites cannot copy.
- **Be accurate.** Do not invent statistics, prices, reviews or guarantees. Link only to sources you have read.
- **Link to the right service page and one or two related posts**, using normal words in the link text.
- **Keep paragraphs short** and use headings, lists and tables. Readers skim on phones.
- **Aim for about 700–1,500 words** when the topic needs it. A short, complete answer beats a long, padded one.
- **Post regularly, but quality comes first.** Two useful posts a week will do more than seven thin ones. Never publish near-duplicate posts that only change the area name.
- **Get a technician or the owner to check every post** before publishing, and use their name in `author:` if they wrote it.

## Ideas for future posts

- Silverfish and booklice in humid flats.
- Lizards in the house: what attracts them.
- Cockroaches coming from the bathroom drain.
- Rat-proofing a ground-floor shop.
- What to check before renting a flat in Thane or Navi Mumbai.
- Pest control before Diwali cleaning.
- Mosquito breeding spots people forget.
- Pest control for schools and coaching classes.
- Area guides: common pest problems in a specific neighbourhood, written from real jobs there.

## Rules the site checks

The build stops with a clear error if:

- `title`, `description` or `date` is missing.
- The file name has capital letters, spaces or other characters.

If an unknown `category` is used, the post goes into "Pest guides". If `service` or `area` does not match a real page, that link is skipped.

Files starting with `_` (like `_template.md`) and this README are never published.

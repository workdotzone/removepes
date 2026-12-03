# Markdown & AI-discovery coverage — removepest.in

**Status:** completed (assessment only, nothing published)
**Evidence date:** 2026-12-03

## Current state (live site)

| Entry point | Live result | Note |
|---|---|---|
| `/llms.txt` | 404 | Not present |
| `/sitemap.md` | 404 | Not present |
| Per-page `.md` equivalents | none found | 0 of 107 eligible canonical URLs |
| `robots.txt` | 200, allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, meta-externalagent | Crawl access for major AI crawlers is open |
| XML sitemap | 200, 107 URLs | Native format; fine |

**Coverage: 0 / 107 eligible pages** have a Markdown representation. Full-site Markdown coverage can't be claimed.

## Assessment

- Markdown mirrors (`llms.txt`, `sitemap.md`, per-page `.md`) are an **optional, owner-defined** discovery layer. No search engine requires them, and having them doesn't prove that any AI system retrieves or cites the site.
- The pages that would gain most from a clean text version are the 15 service pages and the 5 blog guides: they hold factual, answer-style content that AI assistants quote.
- This repo already generates `/llms.txt` from the same data as the pages (`app/llms.txt/route.ts`). It isn't live because of the deployment mismatch (see [site-audit.md § F1](site-audit.md#f1--live-site-is-not-deployed-from-this-repository--high--confirmed)).

## Recommendation (pending owner approval)

1. After the deployment source is fixed, ship `/llms.txt`.
2. Optional: add `/sitemap.md` and `.md` versions of the service and blog pages, generated from the same source content so they can't drift from the HTML.
3. Add a one-line pointer comment in robots.txt and the XML sitemap to `/llms.txt`.

Owner: developer of the live codebase. Next destination: action plan item 8 in [site-audit.md](site-audit.md#5-prioritised-action-list).

# Search crawlers

The public website allows all paths in `robots.txt`. This includes Googlebot,
OAI-SearchBot and Claude-SearchBot; it introduces no change to training permissions.
Search visibility does not require enabling a training crawler. OpenAI separates
OAI-SearchBot from GPTBot; Anthropic separates Claude-SearchBot from ClaudeBot.

When a firewall or hosting policy changes, check both the user agent and the
provider's published network information. A request with a matching user agent
does not prove access from the real crawler's IP addresses.

## Sitemap entries

Add an absolute canonical URL when a new indexable page is published.
Do not list demo contact routes, fragments, unpublished pages or files under `docs/`.
Use a `lastmod` only when it represents a real content update.

## Demo indexing

The demo is hosted on a separate subdomain. Its indexing policy belongs to the
application's demo build, not this website's robots file. Keep it crawlable so
search engines can read its `noindex` directive.

## Structured data

The homepage's JSON-LD links the `WebSite`, its English `WebPage` and the
`WebApplication` through stable IDs. The app's `inLanguage` lists its English and
French interfaces; the page's language describes its actual text. Keep the page
title, description and images aligned with the HTML and visible content.

## Organization

The homepage's JSON-LD also has an `Organization`, the `WebSite`'s publisher,
with `contact@natel.app` and no postal address. The same address is in the
footer of every page that has one, and on the privacy page.

## llms.txt

The root `llms.txt` follows the [llms.txt proposal](https://llmstxt.org/) and links
to the existing overview, demo and project documentation. The homepage advertises
it with `rel="describedby"`. Update its summary and links when the product's scope
or documentation changes; keep version-specific details in the linked documents.
It does not set crawler permissions or guarantee citations. Google says it is
not needed for [AI features in Search](https://developers.google.com/search/docs/appearance/ai-features).

## Markdown for agents

The server answers `/` and 404s with `index.md` and `404.md` when the request's
`Accept` header names `text/markdown`, and adds `Vary: Accept` to every response
at `/` and every 404. The negotiation lives in the server's Caddyfile, outside
this repository. `index.md` carries the homepage's text, without images or HTML,
and the homepage links it as `rel="alternate"`.

## References

Checked on 28 October 2026:

- [OpenAI crawler roles](https://developers.openai.com/api/docs/bots)
- [Anthropic crawler roles](https://privacy.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

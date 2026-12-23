## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Bilingual content (ID/EN)

Every post added or changed under `content/artikel/` or `content/kegiatan/` must get its English counterpart in `content/en/artikel/` or `content/en/kegiatan/` with the **same path and slug**, as part of the same change:

- Translate title, description, body, tables, captions, and image alt text.
- Add `lang: en` to the frontmatter. Keep code, commands, technical terms that are commonly used in English, and source names unchanged.
- Do not add new claims, examples, or sources in the translation.
- Run `npm run check:i18n` before committing; it lists Indonesian posts without an English version.

Fallback behavior: `/en/` listing pages also show untranslated posts with an "English version coming soon" badge linking to the Indonesian page (canonical stays the ID URL). The badge is not a substitute for translating.

## Newest-first ordering

Homepage and archive listings sort by `publishedAt` (full ISO UTC timestamp) when present, falling back to `date`. When publishing on a `date` already used by other posts, add a **unique** `publishedAt` (e.g. `publishedAt: "2026-12-24T12:00:00Z"`) to both ID and EN files so the newest post always appears first. `npm run build` runs `npm run check:order`, which fails on ambiguous publish-time ties.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

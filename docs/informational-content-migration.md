# Informational Content Migration

This pass preserves the old WordPress informational SEO layer that was previously mapped mostly as broad redirects.

## Added

- `/glossary`
- `/glossary/[slug]` for all legacy glossary URLs found in `docs/url-migration.md`
- 155 static glossary/detail pages
- Modern dark/cinematic layout matching the current brand language
- FAQ schema, breadcrumb schema and DefinedTerm schema
- Internal links from glossary terms to relevant services and blog guides
- Sitemap entries for glossary index and all glossary terms

## High-Value Entries With Expanded Content

- `/glossary/בדיקת-לחץ`
- `/glossary/בלון-לחץ`
- `/glossary/לחץ-מים`
- `/glossary/מכשיר-אקוסטי`
- `/glossary/מצלמת-ביוב`
- `/glossary/ביובית`
- `/glossary/סודה-קאוסטית`
- `/glossary/חדירת-שורשים`
- `/glossary/רטיבות-כלואה`

## Redirect Handling

`next.config.ts` now preserves generated glossary routes before applying legacy redirects. This prevents old informational URLs such as `/glossary/בדיקת-לחץ` or `/glossary/בלון-לחץ` from being broadly redirected to generic service pages when a dedicated page exists.

## Verification

- `npm.cmd run lint`
- `npm.cmd run build`

Build result: 253 static pages, including `/glossary` and 155 `/glossary/[slug]` pages.

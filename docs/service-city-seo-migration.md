# Service And City SEO Migration

Generated: 2026-05-10

## What Was Reviewed

- Old WordPress service/city content was fetched from the WordPress REST API.
- 52 service/city related WordPress pages/posts were audited.
- A machine-readable audit is saved in `docs/old-service-city-content-audit.json`.
- A readable source brief is saved in `docs/old-service-city-content-audit.md`.

## Old City Pages Preserved As Dedicated Pages

The new site now includes dedicated pages for the old indexed city slugs instead of sending them to the generic plumber page:

- `/אינסטלטור-בתל-אביב`
- `/אינסטלטור-ברמת-גן`
- `/אינסטלטור-בגבעתיים`
- `/אינסטלטור-בחולון`
- `/אינסטלטור-בבת-ים`
- `/אינסטלטור-בראשון-לציון`
- `/אינסטלטור-ברחובות`
- `/אינסטלטור-באור-יהודה`
- `/אינסטלטור-בבאר-יעקב`
- `/אינסטלטור-בהרצליה`
- `/אינסטלטור-ביהוד`
- `/אינסטלטור-ביפו`
- `/אינסטלטור-בנס-ציונה`
- `/אינסטלטור-בסביון`
- `/אינסטלטור-בפתח-תקווה`
- `/אינסטלטור-בקרית-אונו`
- `/אינסטלטור-ברמת-אביב`
- `/אינסטלטור-ברמת-השרון`
- `/אינסטלטור-במודיעין`

## Old Leak City Pages Preserved

The old "מאתר נזילות מים" city pages now have dedicated modern pages:

- `/מאתר-נזילות-מים-בתל-אביב`
- `/מאתר-נזילות-מים-ברמת-גן`
- `/מאתר-נזילות-מים-בראשון-לציון`
- `/מאתר-נזילות-מים-בפתח-תקווה`

## Content Reuse Strategy

The old WordPress text was not copied directly. It was used as source material for:

- SEO intent and main search phrases.
- Local problem patterns per city.
- Useful FAQ topics.
- Supporting phrases such as צנרת ישנה, חשבון מים חריג, לחץ מים נמוך, ריח ביוב, שורשים, שומנים, מצלמה תרמית, מד לחות, בלון לחץ, מכשיר אקוסטי, מצלמת ביוב and שטיפה בלחץ.
- Modern rewritten sections with shorter paragraphs and clearer conversion flow.

## Redirect Improvement

`next.config.ts` now preserves any URL that exists as a generated site page. This prevents old city URLs from being caught by broad legacy redirects after a dedicated matching page has been added.

Old category/tag/archive URLs can still redirect to the closest dedicated page or service page.

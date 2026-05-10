# Blog Migration

Source material:
- `https://www.guy-plumber.co.il/wp-json/wp/v2/posts?per_page=100`
- Local audit files: `docs/old-wp-posts-api.json`, `docs/old-wp-posts-full.json`

Summary:
- 60 old WordPress posts were inspected.
- 32 high-intent informational articles were rewritten into clean `/blog/[slug]` pages.
- Old article root URLs redirect with 301 status to the matching new blog URL.
- Old category archive URLs redirect to `/blog`.
- Old service and city URLs continue to resolve through preserved service/city pages or the existing legacy redirect table.

Content migration rules used:
- Main topic and SEO intent preserved.
- Long WordPress text was not copied verbatim.
- Each article was rewritten into short sections, takeaways, FAQ, CTA, related services and internal links.
- Overlapping or low-value legacy posts are redirected to the closest useful article or service page.

Canonical blog routes:
- `/blog`
- `/blog/כל-הטיפים-לפתיחת-סתימה`
- `/blog/מדריך-פתיחת-סתימה-בכיור`
- `/blog/פתיחת-סתימה-בשירותים`
- `/blog/סתימות-ביוב-מסובכות`
- `/blog/ביובית-ושאיבת-ביוב`
- `/blog/הסיבות-לריח-ביוב-מחדר-האמבטיה`
- `/blog/סודה-קאוסטית-מידע-והוראות-שימוש`
- `/blog/איתור-נזילות-מים`
- `/blog/איתור-נזילות-מים-בחצר`
- `/blog/איתור-נזילות-במצלמה-תרמית-במחיר-מעולה`
- `/blog/בדיקת-לחץ-לצנרת-מים`
- `/blog/איתור-פיצוץ-בצנרת-מים`
- `/blog/שעון-מים-מסתובב`
- `/blog/מכשיר-אקוסטי-לאיתור-נזילה`
- `/blog/מד-לחות`
- `/blog/איתור-נזילות-באמצעות-בלון-לחץ`
- `/blog/איתור-נזילות-בעזרת-מצלמת-ביוב`
- `/blog/התקנת-צנרת-מים`
- `/blog/צנרת-גבריט`
- `/blog/התקנת-ברזים`
- `/blog/בעיות-נפוצות-של-שירותים-וניאגרות`
- `/blog/כל-מה-שצריך-לדעת-לגבי-מרזבים`
- `/blog/הגברת-לחץ-מים`
- `/blog/למה-אין-לי-מים-חמים-בברז`
- `/blog/התקנה-ותיקון-דודי-שמש`
- `/blog/הכנה-למדיח-כלים-כל-מה-שצריך-לדעת`
- `/blog/מיפוי-תשתיות-מים`
- `/blog/5-סיבות-למה-כדאי-להתקין-מסנני-מים`
- `/blog/טיפים-באינסטלציה-לפני-שאתה-שוכרים-דיר`
- `/blog/כל-השאלות-ותשובות-באינסטלציה`
- `/blog/אינסטלטור-יצאת-צדיק`
- `/blog/אינסטלציה-וסיכונים-מקצועיים`

Redirect examples:

| Old URL | New URL | Status |
| --- | --- | --- |
| `/בלוג` | `/blog` | 301 |
| `/category/:path*` | `/blog` | 301 |
| `/כל-הטיפים-לפתיחת-סתימה` | `/blog/כל-הטיפים-לפתיחת-סתימה` | 301 |
| `/איתור-נזילות-מים` | `/blog/איתור-נזילות-מים` | 301 |
| `/ביובית-ושאיבת-ביוב` | `/blog/ביובית-ושאיבת-ביוב` | 301 |
| `/התקנת-מסנני-מים` | `/blog/5-סיבות-למה-כדאי-להתקין-מסנני-מים` | 301 |
| `/גילוי-נזילות-מים` | `/blog/איתור-נזילות-מים` | 301 |

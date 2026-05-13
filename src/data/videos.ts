export type VideoCategorySlug =
  | "leak-detection"
  | "sewer-camera"
  | "drain-opening"
  | "sewer-services"
  | "plumbing-repairs"
  | "pressure-testing"
  | "field-work";

export type VideoCategory = {
  slug: VideoCategorySlug;
  label: string;
  description: string;
};

export type VideoItem = {
  slug: string;
  youtubeId: string;
  title: string;
  description: string;
  category: VideoCategorySlug;
  relatedServiceSlugs: string[];
  relatedBlogSlugs?: string[];
  featured?: boolean;
};

export const videoCategories: VideoCategory[] = [
  {
    slug: "leak-detection",
    label: "איתור נזילות",
    description: "מצלמה תרמית, גז, מכשיר אקוסטי ובדיקות לחץ לפני פתיחה.",
  },
  {
    slug: "sewer-camera",
    label: "צילום קווי ביוב",
    description: "בדיקות מצלמה לקווי ביוב, שורשים, שברים וחדירת גופים זרים.",
  },
  {
    slug: "drain-opening",
    label: "פתיחת סתימות",
    description: "פתיחת סתימות, שטיפת קווים וניקוזים בשטח.",
  },
  {
    slug: "sewer-services",
    label: "ביובית וקווי ביוב",
    description: "שאיבות, שטיפות קווי ביוב ועבודות תחזוקה לבורות וקווים.",
  },
  {
    slug: "plumbing-repairs",
    label: "תיקוני אינסטלציה",
    description: "החלפות צנרת, תיקוני פיצוץ, ברזים וניקוזים.",
  },
  {
    slug: "pressure-testing",
    label: "בדיקות לחץ",
    description: "בדיקות בלון לחץ, לחץ מים ואימות מקור התקלה.",
  },
  {
    slug: "field-work",
    label: "עבודות מהשטח",
    description: "תיעוד קצר של עבודות אמיתיות ותקלות נפוצות.",
  },
];

const leakBlogs = [
  "איתור-נזילות-מים",
  "איתור-נזילות-מים-בחצר",
  "איתור-נזילות-במצלמה-תרמית-במחיר-מעולה",
  "איתור-פיצוץ-בצנרת-מים",
  "מכשיר-אקוסטי-לאיתור-נזילה",
  "מד-לחות",
  "איתור-נזילות-באמצעות-בלון-לחץ",
];

const drainBlogs = [
  "כל-הטיפים-לפתיחת-סתימה",
  "מדריך-פתיחת-סתימה-בכיור",
  "פתיחת-סתימה-בשירותים",
  "סתימות-ביוב-מסובכות",
  "הסיבות-לריח-ביוב-מחדר-האמבטיה",
];

const sewerBlogs = ["ביובית-ושאיבת-ביוב", "סתימות-ביוב-מסובכות", "איתור-נזילות-בעזרת-מצלמת-ביוב"];

const repairBlogs = [
  "התקנת-צנרת-מים",
  "צנרת-גבריט",
  "התקנת-ברזים",
  "בעיות-נפוצות-של-שירותים-וניאגרות",
  "הגברת-לחץ-מים",
  "למה-אין-לי-מים-חמים-בברז",
];

export const videos: VideoItem[] = [
  {
    slug: "gas-leak-detection-pipe-section",
    youtubeId: "XzJf-a6EJqQ",
    title: "איתור נזילה בגז ותיקון מקטע",
    description: "איתור ממוקד של מקור נזילה בעזרת גז, עם תיקון נקודתי של מקטע הצנרת במקום לפתוח שטח מיותר.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: leakBlogs,
    featured: true,
  },
  {
    slug: "thermal-camera-leak-repair",
    youtubeId: "FCmLVj9Ins4",
    title: "איתור פיצוץ במצלמה תרמית ותיקון",
    description: "שימוש במצלמה תרמית כדי להבין איפה עוברת הנזילה לפני שמחליטים איפה לפתוח ולתקן.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: leakBlogs,
    featured: true,
  },
  {
    slug: "acoustic-leak-detection",
    youtubeId: "9xu_Nqq-VH0",
    title: "איתור נזילה באמצעות מכשיר אקוסטי",
    description: "בדיקה אקוסטית לזיהוי רעשי זרימה חריגים בצנרת נסתרת, בלי לשבור לפני שיש כיוון ברור.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות"],
    relatedBlogSlugs: ["מכשיר-אקוסטי-לאיתור-נזילה", ...leakBlogs],
  },
  {
    slug: "two-yard-gas-leaks",
    youtubeId: "6ASvlnDRcIA",
    title: "איתור בגז בשני מוקדים בחצר",
    description: "דוגמה לאיתור נזילה בחצר כשיש יותר מנקודת חשד אחת וצריך לאמת את מקור התקלה.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["איתור-נזילות-מים-בחצר", ...leakBlogs],
  },
  {
    slug: "sewer-pit-pump-installation",
    youtubeId: "5PQgML1PhdM",
    title: "התקנת בור ביוב ומשאבה טבולה",
    description: "עבודת שטח מלאה בבור ביוב, כולל פתרון שאיבה מסודר למניעת הצפות ותקלות חוזרות.",
    category: "sewer-services",
    relatedServiceSlugs: ["ביובית", "שאיבות-ביוב", "שאיבת-הצפות"],
    relatedBlogSlugs: sewerBlogs,
    featured: true,
  },
  {
    slug: "gas-water-leak-detection",
    youtubeId: "fNirf9V7-YY",
    title: "איתור נזילות מים בגז",
    description: "בדיקה באמצעות גז לאיתור דליפות בצנרת מים כאשר הסימנים לא מספיקים לאבחון מדויק.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות"],
    relatedBlogSlugs: leakBlogs,
  },
  {
    slug: "rusty-water-pipe-failure",
    youtubeId: "y_ja7JstmtE",
    title: "איתור כשל בצינור מים חלוד",
    description: "איתור תקלה בצנרת ישנה וחלודה והבנת האזור שבו נדרש תיקון או החלפה.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["איתור-פיצוץ-בצנרת-מים", "התקנת-צנרת-מים", ...leakBlogs],
  },
  {
    slug: "hot-water-pipe-leak",
    youtubeId: "NGWKqtwp14U",
    title: "איתור נזילה בצנרת מים חמים",
    description: "בדיקה ממוקדת לצנרת מים חמים, שבה שינויי טמפרטורה יכולים לעזור לזהות את מקור התקלה.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["למה-אין-לי-מים-חמים-בברז", ...leakBlogs],
  },
  {
    slug: "thermal-camera-leak-detection",
    youtubeId: "_71-u6RoMMA",
    title: "גילוי נזילה במצלמה תרמית",
    description: "תיעוד קצר של בדיקה תרמית לאיתור מקור רטיבות מאחורי קיר או ריצוף.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות"],
    relatedBlogSlugs: ["איתור-נזילות-במצלמה-תרמית-במחיר-מעולה", ...leakBlogs],
  },
  {
    slug: "cold-water-thermal-leak",
    youtubeId: "fdVr6Ie4TmA",
    title: "גילוי נזילה במים קרים במצלמה תרמית",
    description: "בדיקה תרמית לצנרת מים קרים, עם דגש על קריאת סימנים בשטח ולא רק על ניחוש.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות"],
    relatedBlogSlugs: ["איתור-נזילות-במצלמה-תרמית-במחיר-מעולה", ...leakBlogs],
  },
  {
    slug: "water-intrusion-detection",
    youtubeId: "Ym6iya7j3V4",
    title: "איתור חדירת מים",
    description: "דוגמה לבדיקת חדירת מים והפרדה בין בעיית איטום לבין תקלה בצנרת.",
    category: "field-work",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["איתור-נזילות-מים", "איתור-נזילות-מים-בחצר"],
  },
  {
    slug: "pressure-balloon-leak-detection",
    youtubeId: "lRvAN90oAXc",
    title: "איתור נזילה בעזרת בלון לחץ",
    description: "בדיקת בלון לחץ שמבודדת אזור בצנרת ומראה האם קיימת ירידת לחץ לפני תיקון.",
    category: "pressure-testing",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["איתור-נזילות-באמצעות-בלון-לחץ", "בדיקת-לחץ-לצנרת-מים", ...leakBlogs],
    featured: true,
  },
  {
    slug: "pressure-balloon-and-thermal-camera",
    youtubeId: "XnlWWTDMARk",
    title: "איתור נזילה בבלון לחץ ומצלמה תרמית",
    description: "שילוב שתי שיטות בדיקה כדי לקבל תמונת מצב אמינה יותר לפני שמבצעים פתיחה.",
    category: "pressure-testing",
    relatedServiceSlugs: ["איתור-נזילות"],
    relatedBlogSlugs: ["איתור-נזילות-באמצעות-בלון-לחץ", "בדיקת-לחץ-לצנרת-מים", ...leakBlogs],
  },
  {
    slug: "water-pipe-pressure-test",
    youtubeId: "7kWIquANF0s",
    title: "בדיקת לחץ בצנרת מים",
    description: "בדיקה מסודרת של לחץ בצנרת מים כדי להבין האם קיימת דליפה או ירידת לחץ חריגה.",
    category: "pressure-testing",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["בדיקת-לחץ-לצנרת-מים", "הגברת-לחץ-מים"],
  },
  {
    slug: "bath-drain-leak-repair",
    youtubeId: "FoWatVNkzns",
    title: "איתור נזילה ותיקון באמבטיה",
    description: "בדיקת נזילה באזור אמבטיה, זיהוי מקור הרטיבות ותיקון נקודתי ככל האפשר.",
    category: "plumbing-repairs",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["בעיות-נפוצות-של-שירותים-וניאגרות", ...leakBlogs],
  },
  {
    slug: "shower-leak-repair",
    youtubeId: "-gJg3vzTKpo",
    title: "איתור נזילה במקלחת ותיקון",
    description: "איתור נזילה פעילה באזור מקלחת עם התייחסות לגישה, ניקוז ותיקון מסודר.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["הסיבות-לריח-ביוב-מחדר-האמבטיה", ...leakBlogs],
  },
  {
    slug: "bath-overflow-leak",
    youtubeId: "8827zKZ4bnU",
    title: "איתור נזילה מאביק של אמבטיה",
    description: "זיהוי נזילה באזור אביק אמבטיה, אחת התקלות שמטעות בעלי דירות בגלל רטיבות נסתרת.",
    category: "plumbing-repairs",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: ["בעיות-נפוצות-של-שירותים-וניאגרות", ...leakBlogs],
  },
  {
    slug: "sewer-camera-inspection",
    youtubeId: "UksobLKSxSw",
    title: "צילום צנרת ביוב במצלמה מתקדמת",
    description: "צילום קו ביוב לאבחון שורשים, שברים, הצטברויות וגופים זרים בתוך הקו.",
    category: "sewer-camera",
    relatedServiceSlugs: ["צילום-קווי-ביוב", "ביובית", "פתיחת-סתימות"],
    relatedBlogSlugs: ["איתור-נזילות-בעזרת-מצלמת-ביוב", "סתימות-ביוב-מסובכות"],
    featured: true,
  },
  {
    slug: "main-sewer-line-flush-after-clog",
    youtubeId: "OB4iCNdVZOw",
    title: "שטיפת קו ביוב ראשי אחרי פתיחת סתימה",
    description: "שטיפה בלחץ לקו ביוב ראשי לאחר פתיחת סתימה, כדי להקטין סיכוי לחזרה מהירה של התקלה.",
    category: "drain-opening",
    relatedServiceSlugs: ["פתיחת-סתימות", "ביובית", "צילום-קווי-ביוב"],
    relatedBlogSlugs: drainBlogs,
    featured: true,
  },
  {
    slug: "sewer-line-flushing",
    youtubeId: "1HICNRk4x6U",
    title: "שטיפת קווי ביוב",
    description: "עבודת שטיפת קווי ביוב בשטח בעזרת ציוד מתאים לניקוי הקו והוצאת הצטברויות.",
    category: "sewer-services",
    relatedServiceSlugs: ["ביובית", "פתיחת-סתימות", "שאיבות-ביוב"],
    relatedBlogSlugs: sewerBlogs,
  },
  {
    slug: "drainage-arrangement",
    youtubeId: "Buw52P7AKv4",
    title: "סידור ניקוז מים",
    description: "שיפור ניקוז מים בשטח כדי למנוע הצפות, ריחות ובעיות חוזרות סביב נקודות ניקוז.",
    category: "drain-opening",
    relatedServiceSlugs: ["פתיחת-סתימות", "אינסטלטור", "שאיבת-הצפות"],
    relatedBlogSlugs: drainBlogs,
  },
  {
    slug: "external-kitchen-drain-bypass",
    youtubeId: "kwa8_ERFdtY",
    title: "מעקף חיצוני לצנרת מטבח",
    description: "פתרון צנרת חיצוני כאשר הקו הקיים בעייתי או חסום ונדרש נתיב ניקוז אמין יותר.",
    category: "plumbing-repairs",
    relatedServiceSlugs: ["אינסטלטור", "פתיחת-סתימות"],
    relatedBlogSlugs: ["מדריך-פתיחת-סתימה-בכיור", "התקנת-צנרת-מים"],
  },
  {
    slug: "pipe-burst-repair",
    youtubeId: "VAqQM--SxWM",
    title: "תיקון פיצוץ בצנרת מים",
    description: "תיקון פיצוץ בצנרת לאחר אבחון, פתיחה מבוקרת וסגירה נקייה ככל האפשר.",
    category: "plumbing-repairs",
    relatedServiceSlugs: ["אינסטלטור", "איתור-נזילות"],
    relatedBlogSlugs: ["איתור-פיצוץ-בצנרת-מים", "התקנת-צנרת-מים"],
    featured: true,
  },
  {
    slug: "sp-water-pipe-installation",
    youtubeId: "6o4wJC00zBk",
    title: "התקנת צנרת SP",
    description: "התקנת צנרת מים חדשה בשיטת SP עם תכנון נקודות וחיבורים מסודרים.",
    category: "plumbing-repairs",
    relatedServiceSlugs: ["אינסטלטור"],
    relatedBlogSlugs: ["התקנת-צנרת-מים", "צנרת-גבריט"],
  },
  {
    slug: "concrete-sewer-cover-replacement",
    youtubeId: "4lTzJPnpN5w",
    title: "החלפת מכסה לבור ביוב מבטון",
    description: "החלפת מכסה ישן לבור ביוב כדי לשפר בטיחות, גישה ותחזוקה עתידית.",
    category: "sewer-services",
    relatedServiceSlugs: ["ביובית", "שאיבות-ביוב"],
    relatedBlogSlugs: sewerBlogs,
  },
  {
    slug: "sewer-cover-replacement",
    youtubeId: "8BWOWdehLMI",
    title: "החלפת מכסה לבור ביוב",
    description: "עבודת תחזוקה בבור ביוב עם החלפת מכסה והתאמת גישה לשירות עתידי.",
    category: "sewer-services",
    relatedServiceSlugs: ["ביובית", "שאיבות-ביוב"],
    relatedBlogSlugs: sewerBlogs,
  },
  {
    slug: "sewer-truck-service",
    youtubeId: "fv3Vf66OI0I",
    title: "שירותי ביובית",
    description: "תיעוד שירות ביובית לשאיבה, שטיפה וטיפול בתקלות ביוב בשטח.",
    category: "sewer-services",
    relatedServiceSlugs: ["ביובית", "שאיבות-ביוב", "שאיבת-הצפות"],
    relatedBlogSlugs: ["ביובית-ושאיבת-ביוב", ...sewerBlogs],
  },
  {
    slug: "siphon-installation",
    youtubeId: "KUzJaIAQQXQ",
    title: "התקנת סיפון",
    description: "התקנת סיפון וניקוז בצורה תקינה כדי למנוע ריחות, נזילות וסתימות חוזרות.",
    category: "plumbing-repairs",
    relatedServiceSlugs: ["אינסטלטור", "פתיחת-סתימות"],
    relatedBlogSlugs: ["הסיבות-לריח-ביוב-מחדר-האמבטיה", "מדריך-פתיחת-סתימה-בכיור"],
  },
  {
    slug: "combined-faucet-replacement",
    youtubeId: "Z_hcjV8EYAY",
    title: "החלפת ברז משולב",
    description: "החלפת ברז וחיבורי מים בצורה נקייה ומבוקרת, עם בדיקה בסיום העבודה.",
    category: "plumbing-repairs",
    relatedServiceSlugs: ["אינסטלטור"],
    relatedBlogSlugs: ["התקנת-ברזים", ...repairBlogs],
  },
  {
    slug: "water-leak-detection-general",
    youtubeId: "iMB6bcHnYJ8",
    title: "איתור נזילת מים",
    description: "דוגמה נוספת לאבחון נזילה פעילה והבנת סימנים בשטח לפני תיקון.",
    category: "field-work",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: leakBlogs,
  },
  {
    slug: "water-leak-detection",
    youtubeId: "Or3qK4Gdyms",
    title: "איתור נזילת מים",
    description: "בדיקת שטח לאיתור נזילת מים, עם התייחסות לסימנים, לחץ וגישה לצנרת.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות"],
    relatedBlogSlugs: leakBlogs,
  },
  {
    slug: "thermal-camera-field-detection",
    youtubeId: "tpyTTUP8sKU",
    title: "גילוי נזילה במצלמה תרמית",
    description: "שימוש במצלמה תרמית כחלק מאבחון מקצועי, בעיקר כשיש רטיבות ללא מקור ברור.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות"],
    relatedBlogSlugs: ["איתור-נזילות-במצלמה-תרמית-במחיר-מעולה", ...leakBlogs],
  },
  {
    slug: "thermal-leak-and-repair",
    youtubeId: "Mm9DI_OW3hQ",
    title: "איתור נזילה במצלמה תרמית ותיקון",
    description: "איתור מקור נזילה, החלטה על נקודת פתיחה ותיקון תקלה בצורה מסודרת.",
    category: "leak-detection",
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור"],
    relatedBlogSlugs: leakBlogs,
  },
];

export function getVideoCategory(categorySlug: VideoCategorySlug) {
  return videoCategories.find((category) => category.slug === categorySlug);
}

export function youtubeThumbnail(videoId: string) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function youtubeEmbedUrl(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}`;
}

export function youtubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function uniqueBySlug(items: VideoItem[]) {
  const seen = new Set<string>();

  return items.filter((item) => {
    if (seen.has(item.slug)) {
      return false;
    }

    seen.add(item.slug);
    return true;
  });
}

export function getVideosForServices(serviceSlugs: string[], limit = 3) {
  const directMatches = videos.filter((video) =>
    video.relatedServiceSlugs.some((slug) => serviceSlugs.includes(slug)),
  );
  const featured = videos.filter((video) => video.featured);

  return uniqueBySlug([...directMatches, ...featured]).slice(0, limit);
}

export function getVideosForBlogSlug(blogSlug: string, serviceSlugs: string[] = [], limit = 3) {
  const directMatches = videos.filter((video) => video.relatedBlogSlugs?.includes(blogSlug));
  const serviceMatches = videos.filter((video) =>
    video.relatedServiceSlugs.some((slug) => serviceSlugs.includes(slug)),
  );
  const featured = videos.filter((video) => video.featured);

  return uniqueBySlug([...directMatches, ...serviceMatches, ...featured]).slice(0, limit);
}

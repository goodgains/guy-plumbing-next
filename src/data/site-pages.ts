import { business } from "./business";
import { cities, type City } from "./cities";
import { services, type FAQItem, type Service } from "./services";

export type PageSection = {
  title: string;
  body: string;
  bullets?: string[];
};

export type SitePage = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  image: string;
  imageAlt: string;
  type: "service" | "city" | "about" | "contact";
  serviceName?: string;
  cityName?: string;
  sections: PageSection[];
  faqs: FAQItem[];
  relatedServiceSlugs: string[];
  ctaTitle: string;
  ctaText: string;
};

function serviceToPage(service: Service): SitePage {
  return {
    slug: service.slug,
    title: service.title,
    seoTitle: service.seoTitle,
    description: service.description,
    eyebrow: "שירות מקצועי 24/6",
    heroTitle: service.heroTitle,
    heroSubtitle: service.heroSubtitle,
    image: service.image,
    imageAlt: service.imageAlt,
    type: "service",
    serviceName: service.shortTitle,
    sections: [
      {
        title: `מה כולל שירות ${service.shortTitle}`,
        body: service.description,
        bullets: service.details,
      },
      {
        title: "איך מתבצע הטיפול",
        body:
          "המטרה היא לפתור את התקלה בצורה מסודרת ולא להשאיר אתכם עם סימני שאלה. בכל עבודה מתחילים באבחון, מסבירים את האפשרויות ומבצעים את הטיפול המתאים לשטח.",
        bullets: service.process,
      },
      {
        title: "למי השירות מתאים",
        body:
          "השירות מתאים לדירות, בתים פרטיים, עסקים, מסעדות, בניינים משותפים, חניונים ומתחמים מסחריים באזורי השירות.",
        bullets: service.highlights,
      },
    ],
    faqs: service.faqs,
    relatedServiceSlugs: services
      .filter((item) => item.slug !== service.slug)
      .slice(0, 4)
      .map((item) => item.slug),
    ctaTitle: "צריכים שירות עכשיו?",
    ctaText:
      "שלחו וואטסאפ או התקשרו, נתאר את האפשרויות ונכוון לפתרון המהיר והנכון לתקלה.",
  };
}

function plumberCityPage(city: City): SitePage {
  return {
    slug: city.plumberSlug,
    title: `אינסטלטור ${city.phrase} 24/6`,
    seoTitle: `אינסטלטור ${city.phrase} 24/6 | פתיחת סתימות, נזילות ושירות חירום`,
    description: `מחפשים אינסטלטור ${city.phrase}? שירות מהיר 24/6 לפתיחת סתימות, איתור נזילות, תיקוני צנרת ושירות חירום. חייגו עכשיו לקבלת שירות.`,
    eyebrow: `שירות אינסטלציה ${city.phrase}`,
    heroTitle: `אינסטלטור ${city.phrase} 24/6`,
    heroSubtitle: `${city.plumbingNeed} זמינים למענה מהיר, עבודה נקייה והסבר ברור לפני ביצוע.`,
    image: "/images/cinematic/technician-clog-emergency.png",
    imageAlt: `אינסטלטור מקצועי ${city.phrase}`,
    type: "city",
    cityName: city.name,
    serviceName: "אינסטלטור",
    sections: [
      {
        title: `שירות אינסטלטור מקומי ${city.phrase}`,
        body: `${city.areaNote} ${city.plumbingNeed}`,
        bullets: city.plumbingFocus,
      },
      {
        title: `מה חשוב לדעת ${city.phrase}`,
        body:
          "לכל עיר יש דפוסי תקלות שונים: גיל הצנרת, סוגי המבנים, עומס שימוש, גישה לקווי ביוב והיסטוריית שיפוצים. לכן האבחון מותאם לשטח ולא נעשה לפי ניחוש.",
        bullets: city.localSignals,
      },
      {
        title: `זמינות חירום ${city.phrase}`,
        body: `כאשר יש הצפה, נזילה פעילה או סתימה שמשביתה את הבית או העסק, חשוב לקבל מענה מהיר. ${city.responseNote}`,
        bullets: [
          "הכוונה ראשונית בטלפון לצמצום נזק.",
          "אבחון בשטח לפני תחילת עבודה.",
          "שילוב ביובית, צילום קו או בדיקת לחץ לפי הצורך.",
        ],
      },
    ],
    faqs: [
      city.plumberFaq,
      {
        question: `האם יש אינסטלטור חירום ${city.phrase}?`,
        answer: `כן. במקרי חירום ${city.phrase}, כמו הצפה, נזילה פעילה או סתימה קשה, ניתן לקבל מענה 24/6 לפי זמינות צוותים באזור.`,
      },
      {
        question: `אילו עבודות אינסטלציה מבצעים ${city.phrase}?`,
        answer:
          "פתיחת סתימות, איתור נזילות, תיקוני צנרת, החלפת ברזים, תיקוני אסלות, בדיקות רטיבות ושירותי חירום.",
      },
      {
        question: `האם אפשר להזמין גם ביובית ${city.phrase}?`,
        answer: `כן. אם התקלה קשורה לקו ביוב ראשי, בור מלא או הצפה, ניתן להזמין ביובית ${city.phrase} לשאיבה, שטיפה בלחץ וצילום קו לפי צורך.`,
      },
    ],
    relatedServiceSlugs: ["פתיחת-סתימות", "איתור-נזילות", "ביובית", "צילום-קווי-ביוב"],
    ctaTitle: `צריכים אינסטלטור ${city.phrase}?`,
    ctaText:
      "חייגו עכשיו לשירות מהיר או שלחו וואטסאפ עם תיאור התקלה, כתובת ותמונה אם יש.",
  };
}

function sewerCityPage(city: City): SitePage {
  return {
    slug: city.sewerSlug,
    title: `ביובית ${city.phrase} 24/6`,
    seoTitle: `ביובית ${city.phrase} 24/6 | שאיבות ביוב, פתיחת סתימות וצילום קווים`,
    description: `מחפשים ביובית ${city.phrase}? שירות מהיר 24/6 לשאיבות ביוב, פתיחת סתימות קשות, צילום קווי ביוב ושאיבת הצפות. חייגו עכשיו לקבלת שירות.`,
    eyebrow: `שירות ביובית ${city.phrase}`,
    heroTitle: `ביובית ${city.phrase} 24/6`,
    heroSubtitle: `${city.sewerNeed} שירות מהיר לשאיבה, שטיפה בלחץ, פתיחת סתימות וצילום קווי ביוב.`,
    image: "/images/cinematic/sewer-van-rain-close.png",
    imageAlt: `ביובית מקצועית ${city.phrase}`,
    type: "city",
    cityName: city.name,
    serviceName: "ביובית",
    sections: [
      {
        title: `שירות ביובית מקומי ${city.phrase}`,
        body: `${city.areaNote} ${city.sewerNeed}`,
        bullets: city.sewerFocus,
      },
      {
        title: `מתי להזמין ביובית ${city.phrase}`,
        body:
          "כאשר הסתימה עמוקה, הבור מלא, המים עולים מנקודות ניקוז או שיש הצפה, ביובית מאפשרת טיפול מהיר עם ציוד שאיבה ושטיפה מתאים.",
        bullets: city.localSignals,
      },
      {
        title: `עבודה נקייה ומתואמת ${city.name}`,
        body: `${city.responseNote} לפני שמתחילים, בודקים גישה למשאית, נקודות ביוב והיקף התקלה כדי לבחור את שיטת העבודה הנכונה.`,
        bullets: [
          "בדיקת גישה ופתחי ביוב.",
          "שאיבה או שטיפה לפי סוג התקלה.",
          "צילום קו במקרה של סתימה חוזרת.",
          "הסבר ברור על מניעת חזרה של הבעיה.",
        ],
      },
    ],
    faqs: [
      city.sewerFaq,
      {
        question: `כמה מהר ניתן להזמין ביובית ${city.phrase}?`,
        answer: `במקרי חירום ${city.phrase}, כמו הצפה או קו ביוב חסום, ניתן לקבל מענה מהיר 24/6 לפי זמינות צוותים וגישה למשאית.`,
      },
      {
        question: `אילו שירותי ביובית זמינים ${city.phrase}?`,
        answer:
          "שאיבות ביוב, שאיבת הצפות, פתיחת סתימות קשות, שטיפת קווים בלחץ, שאיבת בורות וצילום קווי ביוב לפי צורך.",
      },
      {
        question: `האם ביובית ${city.phrase} מתאימה גם לעסקים?`,
        answer:
          "כן. השירות מתאים למסעדות, חנויות, משרדים, חניונים, בניינים משותפים, בתים פרטיים ומתחמים מסחריים.",
      },
    ],
    relatedServiceSlugs: ["שאיבות-ביוב", "שאיבת-הצפות", "פתיחת-סתימות", "צילום-קווי-ביוב"],
    ctaTitle: `צריכים ביובית ${city.phrase}?`,
    ctaText:
      "שלחו וואטסאפ או חייגו עכשיו, נבדוק את סוג התקלה ונכוון לשירות המתאים ביותר.",
  };
}

function leakCityPage(city: City): SitePage | null {
  if (!city.leakSlug || !city.leakNeed || !city.leakFocus || !city.leakFaq) {
    return null;
  }

  return {
    slug: city.leakSlug,
    title: `מאתר נזילות מים ${city.phrase}`,
    seoTitle: `מאתר נזילות מים ${city.phrase} | איתור מדויק ללא הרס מיותר`,
    description: `מחפשים מאתר נזילות מים ${city.phrase}? איתור רטיבות, פיצוץ בצנרת ונזילות סמויות עם ציוד מתקדם, אבחון מסודר ותיקון ממוקד.`,
    eyebrow: `איתור נזילות מים ${city.phrase}`,
    heroTitle: `מאתר נזילות מים ${city.phrase}`,
    heroSubtitle: `${city.leakNeed} בודקים את מקור הרטיבות לפני שבירה ומסבירים את אפשרויות התיקון.`,
    image: "/images/cinematic/tracer-gas-garden-cinematic.png",
    imageAlt: `מאתר נזילות מים ${city.phrase}`,
    type: "city",
    cityName: city.name,
    serviceName: "איתור נזילות",
    sections: [
      {
        title: `איתור נזילות מקומי ${city.phrase}`,
        body: `${city.areaNote} ${city.leakNeed}`,
        bullets: city.leakFocus,
      },
      {
        title: `אבחון לפני פתיחה ${city.phrase}`,
        body:
          "רטיבות בקיר או ברצפה לא תמיד מגיעה מהמקום שבו רואים את הכתם. לכן משלבים בדיקה בשטח, ציוד מתאים והסבר ברור לפני שמחליטים על תיקון.",
        bullets: city.localSignals,
      },
      {
        title: `מה מקבלים בסיום הבדיקה`,
        body:
          "המטרה היא לצאת עם הבנה ברורה: מקור התקלה, רמת הדחיפות, אפשרויות תיקון והאם נדרש תיעוד לדיירים, ועד בית או ביטוח.",
        bullets: [
          "זיהוי מקור הרטיבות ככל שניתן ללא הרס מיותר.",
          "הכוונה לתיקון נקודתי ומסודר.",
          "שילוב אינסטלטור, ביובית או צילום קו לפי מקור התקלה.",
        ],
      },
    ],
    faqs: [
      city.leakFaq,
      {
        question: `האם איתור נזילות ${city.phrase} מחייב שבירת קיר?`,
        answer:
          "לא בהכרח. מתחילים בבדיקות לא פולשניות ככל האפשר, ורק אם הממצאים מצדיקים זאת מתקדמים לפתיחה נקודתית.",
      },
      {
        question: `באיזה ציוד משתמשים לאיתור נזילה ${city.phrase}?`,
        answer:
          "לפי סוג התקלה ניתן לשלב מצלמה תרמית, מד לחות, בדיקת לחץ, מכשיר אקוסטי, בלון לחץ, מצלמת ביוב או בדיקות נוספות.",
      },
    ],
    relatedServiceSlugs: ["איתור-נזילות", "אינסטלטור", "צילום-קווי-ביוב", "פתיחת-סתימות"],
    ctaTitle: `צריכים מאתר נזילות מים ${city.phrase}?`,
    ctaText:
      "שלחו תמונה של הרטיבות או התקשרו, ונכוון אתכם לבדיקה המתאימה לפני שמתחילים לשבור.",
  };
}

const aboutPage: SitePage = {
  slug: "אודות",
  title: `אודות ${business.name}`,
  seoTitle: `אודות | ${business.name}`,
  description:
    "הכירו את גיא אינסטלציה וביובית: שירות מקצועי, מהיר ונקי לאינסטלציה, ביובית, שאיבות ואיתור נזילות באזורי המרכז, השפלה והדרום.",
  eyebrow: "מקצועיות, זמינות ושקיפות",
  heroTitle: `אודות ${business.name}`,
  heroSubtitle:
    "עסק שירות מקומי שמאמין באבחון נכון, עבודה נקייה, זמינות גבוהה והסבר ברור לפני כל טיפול.",
  image: "/images/cinematic/technician-clog-emergency.png",
  imageAlt: "גיא אינסטלציה וביובית בעבודת שטח",
  type: "about",
  sections: [
    {
      title: "גישה מקצועית לשירותי אינסטלציה וביוב",
      body:
        "כל קריאה מתחילה בהבנת התקלה ובבחירת הציוד הנכון. המטרה היא לפתור את הבעיה בפעם הראשונה, לצמצם נזק ולתת ללקוח תמונה ברורה של המצב.",
      bullets: [
        "שירות לבית, לעסק ולבניינים משותפים.",
        "שילוב אינסטלציה, ביובית, צילום קווים ואיתור נזילות.",
        "הסבר ברור לפני עבודה ושמירה על אזור נקי.",
      ],
    },
    {
      title: "אזורי שירות",
      body: `השירות ניתן באזורי ${business.serviceAreas.join(", ")}.`,
      bullets: business.serviceAreas.slice(3),
    },
  ],
  faqs: [
    {
      question: "האם השירות מתאים גם לעסקים?",
      answer:
        "כן. השירות מתאים לבתים פרטיים, דירות, מסעדות, חנויות, משרדים, ועדי בתים ומתחמים מסחריים.",
    },
    {
      question: "האם ניתן לקבל שירות חירום?",
      answer:
        "כן. במקרי חירום כמו נזילה פעילה, סתימה קשה או הצפה ניתן לקבל מענה 24/6 לפי זמינות צוותים באזור.",
    },
  ],
  relatedServiceSlugs: ["אינסטלטור", "ביובית", "איתור-נזילות", "פתיחת-סתימות"],
  ctaTitle: "רוצים להתייעץ?",
  ctaText: "שלחו הודעה קצרה עם תיאור התקלה ונחזור עם הכוונה ברורה.",
};

const contactPage: SitePage = {
  slug: "צור-קשר",
  title: "צור קשר",
  seoTitle: `צור קשר | ${business.name}`,
  description:
    "צרו קשר עם גיא אינסטלציה וביובית לשירות אינסטלטור, ביובית, פתיחת סתימות, איתור נזילות ושאיבות חירום 24/6.",
  eyebrow: "מענה מהיר",
  heroTitle: "צריכים שירות אינסטלציה או ביובית?",
  heroSubtitle:
    "חייגו או שלחו וואטסאפ עם תיאור קצר של התקלה, מיקום ותמונה אם יש. נחזור עם הכוונה מהירה.",
  image: "/images/cinematic/sewer-van-rain-close.png",
  imageAlt: "שירות ביובית ואינסטלציה",
  type: "contact",
  sections: [
    {
      title: "פרטי התקשרות",
      body:
        "במקרה של נזילה, סתימה, הצפה או צורך בביובית, כדאי ליצור קשר עם תיאור קצר של התקלה והעיר שבה נדרש השירות.",
      bullets: [
        "מענה לקריאות חירום לפי זמינות באזור.",
        "אפשר לשלוח תיאור קצר, עיר ותמונה של התקלה.",
        "מתאימים את השירות לפי סוג התקלה: אינסטלטור, ביובית, איתור נזילות או צילום קו.",
      ],
    },
    {
      title: "מה כדאי לשלוח בוואטסאפ",
      body:
        "כדי להבין את התקלה מהר, מומלץ לצרף כתובת כללית, תיאור קצר, תמונה או סרטון קצר של הנזילה, הסתימה או ההצפה.",
      bullets: [
        "מה התקלה ומה הדחיפות.",
        "באיזה עיר ושכונה מדובר.",
        "האם יש גישה לפתח ביוב או ברז ראשי.",
      ],
    },
  ],
  faqs: [
    {
      question: "האם אפשר לשלוח תמונה לפני הגעה?",
      answer:
        "כן. תמונה או סרטון קצר יכולים לעזור להבין אם מדובר בסתימה, נזילה, הצפה או צורך בביובית.",
    },
    {
      question: "האם מקבלים שירות 24/6?",
      answer:
        "כן. במקרי חירום ניתן לקבל מענה גם בשעות לא שגרתיות, בהתאם לזמינות באזור.",
    },
  ],
  relatedServiceSlugs: ["אינסטלטור", "ביובית", "שאיבת-הצפות", "איתור-נזילות"],
  ctaTitle: "שירות חירום עכשיו",
  ctaText: "חייגו עכשיו או שלחו וואטסאפ לקבלת מענה מהיר.",
};

const emergencyPlumberPage: SitePage = {
  slug: "אינסטלטור-חירום",
  title: "אינסטלטור חירום 24/6",
  seoTitle: "אינסטלטור חירום 24/6 | פתיחת סתימות, נזילות והצפות",
  description:
    "אינסטלטור חירום זמין לטיפול מהיר בסתימות קשות, נזילות פעילות, הצפות ותקלות אינסטלציה דחופות בבית ובעסק.",
  eyebrow: "שירות חירום אמיתי",
  heroTitle: "אינסטלטור חירום כשאי אפשר לחכות",
  heroSubtitle:
    "מים פעילים, הצפה, ריח ביוב או סתימה שלא משתחררת דורשים מענה מהיר, אבחון ברור וטיפול שמחזיר שליטה לבית או לעסק.",
  image: "/images/cinematic/active-pipe-burst-cinematic.png",
  imageAlt: "אינסטלטור חירום מטפל בתקלה דחופה",
  type: "service",
  serviceName: "אינסטלטור חירום",
  sections: [
    {
      title: "מתי מזמינים אינסטלטור חירום",
      body:
        "שירות חירום מתאים כאשר התקלה פעילה ועלולה לגרום לנזק מיידי: מים שלא נעצרים, הצפה, סתימה באסלה יחידה, ריח ביוב חריף או חשד לפיצוץ בצנרת.",
      bullets: [
        "נזילה פעילה או פיצוץ בצנרת מים.",
        "סתימה קשה בשירותים, במקלחת או בקו ראשי.",
        "הצפה בבית, בעסק, בחניון או בבניין משותף.",
      ],
    },
    {
      title: "איך מתבצע טיפול חירום",
      body:
        "מתחילים בשיחה קצרה להבנת הדחיפות, סוגרים מים אם צריך, מגיעים עם ציוד מתאים ומבצעים אבחון בשטח לפני פתיחה, שאיבה או תיקון.",
      bullets: [
        "הכוונה מיידית עד הגעה.",
        "אבחון לפני פירוק או שבירה.",
        "טיפול נקי ומסודר ככל האפשר גם במצב לחץ.",
      ],
    },
    {
      title: "שירות חירום לבית ולעסק",
      body:
        "המענה מתאים לדירות, בתים פרטיים, עסקים, מסעדות, חנויות ובניינים משותפים באזורי השירות. במקרה של קו ביוב או הצפה גדולה משלבים ביובית לפי הצורך.",
      bullets: business.serviceAreas.slice(3),
    },
  ],
  faqs: [
    {
      question: "מה לעשות עד שהאינסטלטור מגיע?",
      answer:
        "אם אפשר, סגרו את ברז המים הראשי, הרחיקו חשמל מאזור רטוב ושלחו תמונה או סרטון כדי שנוכל להבין את הדחיפות.",
    },
    {
      question: "האם כל סתימה היא מקרה חירום?",
      answer:
        "לא. אבל אם יש הצפה, אסלה יחידה שלא עובדת, ריח ביוב חריף או מים שעולים מנקודות ניקוז - כדאי לטפל מיד.",
    },
    {
      question: "מתי צריך ביובית במקום אינסטלטור חירום?",
      answer:
        "כאשר מדובר בקו ראשי, בור ביוב, הצפה גדולה או סתימה חיצונית, ייתכן שיידרש שירות ביובית עם שאיבה או שטיפה בלחץ.",
    },
  ],
  relatedServiceSlugs: ["אינסטלטור", "פתיחת-סתימות", "איתור-נזילות", "שאיבת-הצפות"],
  ctaTitle: "צריך אינסטלטור חירום עכשיו?",
  ctaText: "חייגו או שלחו וואטסאפ עם תיאור קצר של התקלה ונכוון אתכם במהירות.",
};

export const servicePages = services.map(serviceToPage);
export const cityPages = [
  ...cities.map(plumberCityPage),
  ...cities.map(sewerCityPage),
  ...cities.map(leakCityPage).filter((page): page is SitePage => Boolean(page)),
];

export const sitePages: SitePage[] = [
  ...servicePages,
  emergencyPlumberPage,
  ...cityPages,
  aboutPage,
  contactPage,
];

export const allPageSlugs = sitePages.map((page) => page.slug);

export function getPageBySlug(slug: string) {
  return sitePages.find((page) => page.slug === slug);
}

export function getRelatedServices(slugs: string[]) {
  return slugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is Service => Boolean(service));
}

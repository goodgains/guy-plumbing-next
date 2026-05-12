export type WorkImage = {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  services: string[];
};

export const workImages: WorkImage[] = [
  {
    src: "/images/cinematic/thermal-leak-living-room.png",
    alt: "איתור נזילה סמויה בעזרת מצלמה תרמית בתוך בית",
    eyebrow: "איתור תרמי",
    title: "בדיקת רטיבות מדויקת לפני פתיחת קיר או רצפה",
    services: ["איתור-נזילות", "אינסטלטור", "אינסטלטור-חירום"],
  },
  {
    src: "/images/cinematic/pressure-gauge-shower.png",
    alt: "בדיקת לחץ מים במקלחת עם מד לחץ מקצועי",
    eyebrow: "בדיקת לחץ",
    title: "בודקים לחץ מים ותוואי תקלה לפני שמחליפים חלקים",
    services: ["איתור-נזילות", "אינסטלטור"],
  },
  {
    src: "/images/cinematic/sink-plunger-close.png",
    alt: "פתיחת סתימה בכיור בעזרת פומפה וציוד מתאים",
    eyebrow: "פתיחת סתימות",
    title: "פתיחה נקייה של סתימות בכיור, באמבטיה ובנקודות ניקוז",
    services: ["פתיחת-סתימות", "אינסטלטור"],
  },
  {
    src: "/images/cinematic/active-pipe-burst-close.png",
    alt: "פיצוץ צנרת פעיל לפני איתור ותיקון",
    eyebrow: "פיצוץ צנרת",
    title: "תגובה מהירה כשיש מים פעילים ונזק שעלול להתפשט",
    services: ["אינסטלטור-חירום", "איתור-נזילות", "שאיבת-הצפות", "אינסטלטור"],
  },
  {
    src: "/images/cinematic/pipe-locator-road.png",
    alt: "איתור תוואי צנרת ונזילה סמויה בשטח חיצוני",
    eyebrow: "איתור תוואי",
    title: "מאתרים קווים ונקודות תקלה בלי לפתוח שטח מיותר",
    services: ["איתור-נזילות", "אינסטלטור"],
  },
  {
    src: "/images/cinematic/technician-ladder-cinematic.png",
    alt: "אינסטלטור מקצועי עם ציוד עבודה באתר",
    eyebrow: "צוות מקצועי",
    title: "עבודה מסודרת גם בתקלות מורכבות ובסביבת בניין",
    services: ["אינסטלטור", "אינסטלטור-חירום", "איתור-נזילות"],
  },
  {
    src: "/images/cinematic/sewer-van-rain-close.png",
    alt: "רכב שירות עם ציוד שטיפה בלחץ וביובית",
    eyebrow: "ביובית ושטיפה בלחץ",
    title: "ציוד שטח מוכן לפתיחת קווים ושאיבות",
    services: ["ביובית", "שאיבות-ביוב", "שאיבת-הצפות", "פתיחת-סתימות"],
  },
  {
    src: "/images/cinematic/open-sewer-manhole-cinematic.png",
    alt: "פתח ביוב פתוח עם צינור עבודה",
    eyebrow: "קווי ביוב",
    title: "גישה לקו, שאיבה וניקוי לפי מצב השטח",
    services: ["ביובית", "שאיבות-ביוב", "פתיחת-סתימות", "צילום-קווי-ביוב"],
  },
  {
    src: "/images/cinematic/pipe-camera-field-cinematic.png",
    alt: "ערכת צילום קווי ביוב ליד חפירה",
    eyebrow: "צילום קווים",
    title: "מצלמה ייעודית לאבחון שורשים, שברים וסתימות",
    services: ["צילום-קווי-ביוב", "פתיחת-סתימות", "ביובית"],
  },
  {
    src: "/images/cinematic/pipe-camera-monitor-clear-cinematic.png",
    alt: "מסך מצלמת ביוב מציג חסימה בתוך הקו",
    eyebrow: "אבחון פנימי",
    title: "רואים מה קורה בתוך הצנרת לפני שמחליטים",
    services: ["צילום-קווי-ביוב", "פתיחת-סתימות"],
  },
  {
    src: "/images/cinematic/tracer-gas-garden-cinematic.png",
    alt: "ציוד איתור נזילות בגז בחצר בית",
    eyebrow: "איתור נזילות",
    title: "בדיקות שטח עם ציוד איתור מתקדם",
    services: ["איתור-נזילות", "אינסטלטור", "אינסטלטור-חירום"],
  },
  {
    src: "/images/cinematic/tracer-gas-yard-cinematic.png",
    alt: "גלאי גז לאיתור נזילה במדשאה",
    eyebrow: "איתור בגז",
    title: "איתור נקודתי שמצמצם פתיחה מיותרת",
    services: ["איתור-נזילות", "אינסטלטור"],
  },
  {
    src: "/images/cinematic/acoustic-leak-locator-cinematic.png",
    alt: "מכשיר אקוסטי לאיתור נזילת מים",
    eyebrow: "איתור אקוסטי",
    title: "בדיקה מקצועית לפני שבירה או חפירה",
    services: ["איתור-נזילות", "אינסטלטור-חירום"],
  },
  {
    src: "/images/cinematic/active-pipe-burst-cinematic.png",
    alt: "פיצוץ צנרת פעיל בחצר",
    eyebrow: "חירום מים",
    title: "פיצוץ פעיל דורש תגובה מהירה ומדויקת",
    services: ["אינסטלטור-חירום", "איתור-נזילות", "שאיבת-הצפות", "אינסטלטור"],
  },
  {
    src: "/images/cinematic/yard-excavation-cinematic.png",
    alt: "תיקון צנרת לאחר חפירה בחצר",
    eyebrow: "תיקון צנרת",
    title: "חושפים את התקלה ומתקנים בצורה מסודרת",
    services: ["אינסטלטור", "איתור-נזילות", "אינסטלטור-חירום"],
  },
  {
    src: "/images/cinematic/underground-pipe-repair-cinematic.png",
    alt: "צנרת חשופה לאחר תיקון מתחת לקרקע",
    eyebrow: "עבודת צנרת",
    title: "טיפול ממוקד בצנרת מתחת לפני השטח",
    services: ["אינסטלטור", "איתור-נזילות"],
  },
  {
    src: "/images/cinematic/yard-leak-worksite-cinematic.png",
    alt: "אזור עבודה בחצר עם ציוד איתור ותיקון נזילות",
    eyebrow: "עבודת חצר",
    title: "עבודה נקייה ככל האפשר גם בתקלות מורכבות",
    services: ["אינסטלטור", "איתור-נזילות", "אינסטלטור-חירום"],
  },
  {
    src: "/images/cinematic/indoor-pipe-camera-cinematic.png",
    alt: "מצלמת קווי ביוב בתוך חדר רחצה",
    eyebrow: "בדיקה בבית",
    title: "בדיקות גם בתוך הבית בלי ניחושים מיותרים",
    services: ["צילום-קווי-ביוב", "פתיחת-סתימות", "אינסטלטור"],
  },
];

export function getWorkImagesForServices(serviceSlugs: string[], limit = 4) {
  const selected = workImages.filter((image) =>
    image.services.some((serviceSlug) => serviceSlugs.includes(serviceSlug)),
  );
  const fallback = workImages.filter((image) => !selected.includes(image));

  return [...selected, ...fallback].slice(0, limit);
}

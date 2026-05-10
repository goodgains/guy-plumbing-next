export type WorkImage = {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  services: string[];
};

export const workImages: WorkImage[] = [
  {
    src: "/images/field/sewer-jetting-van.jpeg",
    alt: "רכב שירות עם ציוד שטיפה בלחץ וביובית",
    eyebrow: "ביובית ושטיפה בלחץ",
    title: "ציוד שטח מוכן לפתיחת קווים ושאיבות",
    services: ["ביובית", "שאיבות-ביוב", "שאיבת-הצפות", "פתיחת-סתימות"],
  },
  {
    src: "/images/field/open-sewer-manhole.jpeg",
    alt: "פתח ביוב פתוח עם צינור עבודה",
    eyebrow: "קווי ביוב",
    title: "גישה לקו, שאיבה וניקוי לפי מצב השטח",
    services: ["ביובית", "שאיבות-ביוב", "פתיחת-סתימות", "צילום-קווי-ביוב"],
  },
  {
    src: "/images/field/pipe-camera-field-kit.jpeg",
    alt: "ערכת צילום קווי ביוב ליד חפירה",
    eyebrow: "צילום קווים",
    title: "מצלמה ייעודית לאבחון שורשים, שברים וסתימות",
    services: ["צילום-קווי-ביוב", "פתיחת-סתימות", "ביובית"],
  },
  {
    src: "/images/field/pipe-camera-monitor-blockage.jpeg",
    alt: "מסך מצלמת ביוב מציג חסימה בתוך הקו",
    eyebrow: "אבחון פנימי",
    title: "רואים מה קורה בתוך הצנרת לפני שמחליטים",
    services: ["צילום-קווי-ביוב", "פתיחת-סתימות"],
  },
  {
    src: "/images/field/tracer-gas-garden.jpeg",
    alt: "ציוד איתור נזילות בגז בחצר בית",
    eyebrow: "איתור נזילות",
    title: "בדיקות שטח עם ציוד איתור מתקדם",
    services: ["איתור-נזילות", "אינסטלטור", "אינסטלטור-חירום"],
  },
  {
    src: "/images/field/tracer-gas-detector.jpeg",
    alt: "גלאי גז לאיתור נזילה במדשאה",
    eyebrow: "איתור בגז",
    title: "איתור נקודתי שמצמצם פתיחה מיותרת",
    services: ["איתור-נזילות", "אינסטלטור"],
  },
  {
    src: "/images/field/acoustic-leak-locator.jpeg",
    alt: "מכשיר אקוסטי לאיתור נזילת מים",
    eyebrow: "איתור אקוסטי",
    title: "בדיקה מקצועית לפני שבירה או חפירה",
    services: ["איתור-נזילות", "אינסטלטור-חירום"],
  },
  {
    src: "/images/field/active-pipe-burst.jpeg",
    alt: "פיצוץ צנרת פעיל בחצר",
    eyebrow: "חירום מים",
    title: "פיצוץ פעיל דורש תגובה מהירה ומדויקת",
    services: ["אינסטלטור-חירום", "איתור-נזילות", "שאיבת-הצפות", "אינסטלטור"],
  },
  {
    src: "/images/field/pipe-repair-excavation.jpeg",
    alt: "תיקון צנרת לאחר חפירה בחצר",
    eyebrow: "תיקון צנרת",
    title: "חושפים את התקלה ומתקנים בצורה מסודרת",
    services: ["אינסטלטור", "איתור-נזילות", "אינסטלטור-חירום"],
  },
  {
    src: "/images/field/underground-pipe-repair.jpeg",
    alt: "צנרת חשופה לאחר תיקון מתחת לקרקע",
    eyebrow: "עבודת צנרת",
    title: "טיפול ממוקד בצנרת מתחת לפני השטח",
    services: ["אינסטלטור", "איתור-נזילות"],
  },
  {
    src: "/images/field/yard-leak-repair-worksite.jpeg",
    alt: "אזור עבודה בחצר עם ציוד איתור ותיקון נזילות",
    eyebrow: "עבודת חצר",
    title: "עבודה נקייה ככל האפשר גם בתקלות מורכבות",
    services: ["אינסטלטור", "איתור-נזילות", "אינסטלטור-חירום"],
  },
  {
    src: "/images/field/indoor-pipe-camera-inspection.jpeg",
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

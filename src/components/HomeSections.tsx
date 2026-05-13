import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeDollarSign,
  Camera,
  CheckCircle2,
  CircleDollarSign,
  CirclePlus,
  Clock3,
  Droplets,
  Gauge,
  Headphones,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Toilet,
  Truck,
  UserRound,
  Wrench,
} from "lucide-react";
import { phoneHref, phoneLabel, whatsappHref } from "@/data/business";

const vanImage = "/images/cinematic/sewer-van-rain-close.png";
const heroImage = "/images/hero/emergency-van-rain.png";
const googleMapsHref =
  "https://www.google.com/maps/search/?api=1&query=%D7%92%D7%99%D7%90%20%D7%94%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8%20%D7%95%D7%A9%D7%99%D7%A8%D7%95%D7%AA%D7%99%20%D7%91%D7%99%D7%95%D7%91%D7%99%D7%AA";

const homeFaq = [
  {
    question: "מתי כדאי להזמין אינסטלטור ולא לנסות לפתור לבד?",
    answer:
      "כאשר יש מים שעולים חזרה, ריח ביוב, נזילה סמויה, שעון מים מסתובב, לחץ מים לא תקין או סתימה שחוזרת שוב ושוב, עדיף להזמין אינסטלטור שמאבחן את מקור התקלה ולא רק מטפל בסימפטום.",
  },
  {
    question: "כמה זמן לוקח להגיע?",
    answer: "בדרך כלל מתאמים הגעה מהירה לפי אזור וסוג התקלה. בתקלות דחופות מקבלים עדיפות.",
  },
  {
    question: "האם השירות זמין בשבת וחג?",
    answer: "השירות פעיל 24/6. במקרים דחופים נשמח לקבל פרטים בוואטסאפ ולכוון לפי זמינות צוותים.",
  },
  {
    question: "כמה עולה פתיחת סתימה?",
    answer:
      "המחיר תלוי במיקום הסתימה, בגישה, בעומק הקו ובציוד הנדרש: פומפה, ספירלה, שטיפה בלחץ, צילום קו ביוב או ביובית. מקבלים הסבר לפני תחילת העבודה.",
  },
  {
    question: "האם אתם מטפלים גם בנזילות נסתרות?",
    answer:
      "כן. במקרים של רטיבות, חשבון מים חריג או פיצוץ סמוי משלבים לפי הצורך מצלמה תרמית, מד לחות, בדיקת לחץ, מכשיר אקוסטי, חיישן גז או בדיקת קווי ניקוז.",
  },
  {
    question: "מה כולל שירות אינסטלטור לבית?",
    answer:
      "השירות כולל פתיחת סתימות, תיקון נזילות, החלפת ברזים, סיפונים וניאגרות, טיפול בלחץ מים, התקנות כלים סניטריים, בדיקת דודי שמש וחיבורי מים, צילום קווי ביוב ותיקוני צנרת.",
  },
  {
    question: "האם אינסטלטור יכול לעזור בחשבון מים גבוה?",
    answer:
      "כן. אם שעון המים מסתובב כשכל הברזים סגורים או שהחשבון חריג, מבצעים בדיקות ממוקדות כדי להבין אם מדובר בניאגרה, השקיה, דוד, צנרת מים או נזילה סמויה.",
  },
  {
    question: "האם יש אחריות על העבודה?",
    answer: "כן, בהתאם לסוג העבודה ולמצב התשתית בשטח. מסבירים מראש מה כולל הטיפול.",
  },
];

export { homeFaq };

const trustItems = [
  { title: "שקיפות לפני עבודה", text: "מסבירים מה התקלה ומה האפשרויות לפני שמתחילים", icon: BadgeDollarSign },
  { title: "לא שוברים בלי סיבה", text: "בודקים עם ציוד מתאים לפני פתיחת קיר או ריצוף", icon: Search },
  { title: "פתרון מהשורש", text: "מטפלים במקור התקלה כדי שלא תחזור שוב", icon: ShieldCheck },
  { title: "עבודה נקייה ומסודרת", text: "בדיקה בסיום, הסבר ברור ושקט אחרי הטיפול", icon: CheckCircle2 },
];

const services = [
  {
    title: "איתור נזילות",
    text: "איתור נזילות מים בטכנולוגיה מתקדמת ללא הרס.",
    href: "/איתור-נזילות",
    image: "/images/cinematic/thermal-leak-camera-door.png",
    icon: Wrench,
  },
  {
    title: "שאיבת קווים",
    text: "שטיפת קווי ביוב בלחץ מים גבוה לניקוי יסודי.",
    href: "/שאיבות-ביוב",
    image: "/images/cinematic/open-sewer-manhole-cinematic.png",
    icon: Droplets,
  },
  {
    title: "תיקוני אינסטלציה",
    text: "אינסטלטור לתיקון נזילות, החלפת ברזים, אסלות, ניאגרות וסיפונים.",
    href: "/אינסטלטור",
    image: "/images/cinematic/technician-level-wall.png",
    icon: Wrench,
  },
  {
    title: "צילום קווי ביוב",
    text: "צילום קווי ביוב לאיתור בעיות ושורשים בעזרת מצלמות מתקדמות.",
    href: "/צילום-קווי-ביוב",
    image: "/images/cinematic/pipe-camera-field-cinematic.png",
    icon: Camera,
  },
  {
    title: "שירותי ביובית",
    text: "שאיבת בורות, הצפות, פינוי ביוב וציוד מתקדם.",
    href: "/ביובית",
    image: vanImage,
    icon: Truck,
  },
  {
    title: "פתיחת סתימות",
    text: "פתיחת סתימות בכיור, אסלה, אמבטיה, מרפסת וקווי ניקוז משותפים.",
    href: "/פתיחת-סתימות",
    image: "/images/cinematic/sink-plunger-close.png",
    icon: Toilet,
  },
];

const plumberAuthorityItems = [
  {
    title: "אינסטלטור לבית ולעסק",
    text:
      "טיפול בתקלות יומיומיות כמו ברז מטפטף, ניאגרה שרצה, סיפון נוזל, אסלה סתומה, לחץ מים נמוך או ריח ביוב שחוזר. המטרה היא לפתור נקי ומסודר, בלי לנחש ובלי להחמיר את התקלה.",
    href: "/אינסטלטור",
    icon: Wrench,
  },
  {
    title: "פתיחת סתימות עם אבחון",
    text:
      "סתימה בכיור, באמבטיה או בשירותים יכולה להיות לכלוך קרוב לפתח, אבל גם שורשים, שיפוע בעייתי או קו ביוב חסום. אינסטלטור מקצועי בודק לפני שמחליטים אם צריך ספירלה, שטיפה בלחץ או צילום קו.",
    href: "/פתיחת-סתימות",
    icon: Toilet,
  },
  {
    title: "איתור נזילות לפני שבירה",
    text:
      "כאשר יש רטיבות, עובש, חשבון מים חריג או שעון מים מסתובב, מבצעים בדיקות לפי סוג המערכת: מצלמה תרמית, מד לחות, בדיקת לחץ, חיישן גז או מכשיר אקוסטי.",
    href: "/איתור-נזילות",
    icon: Search,
  },
  {
    title: "ביובית, שאיבות וצילום קווים",
    text:
      "בתקלות ביוב קשות, הצפות, בורות שומן או קו שחוזר להיסתם, משלבים ביובית, שטיפת קווים בלחץ וצילום קווי ביוב כדי להבין את מקור הבעיה ולא רק לפנות את המים.",
    href: "/ביובית",
    icon: Truck,
  },
];

const plumbingProblems = [
  {
    title: "ריח ביוב מהמקלחת",
    text: "בדיקת סיפון, מחסום ריח, אוורור קו, גומיות אסלה וסתימה חלקית לפני שמחליפים ריצוף או כלים סניטריים.",
    href: "/blog/הסיבות-לריח-ביוב-מחדר-האמבטיה",
  },
  {
    title: "לחץ מים חלש",
    text: "בודקים אם התקלה נקודתית או בכל הבית, מסננים, ברז ראשי, מפחית לחץ, דוד, משאבה וקוטר צנרת.",
    href: "/blog/הגברת-לחץ-מים",
  },
  {
    title: "שעון מים מסתובב",
    text: "סימן חשוב לנזילה סמויה, ניאגרה שרצה, השקיה פתוחה או תקלה בקו מים. מתחילים מבדיקת צרכנים ואז מאתרים לפי אזורים.",
    href: "/blog/שעון-מים-מסתובב",
  },
  {
    title: "סודה קאוסטית וסתימות",
    text: "חומרים כימיים עלולים לסכן את הצנרת ואת מי שמטפל בה. במקרים רבים פתרון מכני ומבוקר עדיף ובטוח יותר.",
    href: "/blog/סודה-קאוסטית-מידע-והוראות-שימוש",
  },
  {
    title: "דודי שמש וחיבורי מים",
    text: "לפני החלפת רכיב יקר בודקים לחץ, ברזים, נזילות, שסתומים, צנרת הזנה וחיבורי מים סביב הדוד.",
    href: "/blog/התקנה-ותיקון-דודי-שמש",
  },
  {
    title: "כלים סניטריים",
    text: "אסלות, כיורים, ברזים וניאגרות דורשים התקנה מדויקת, איטום נכון ובדיקת נזילות בסיום העבודה.",
    href: "/blog/התקנת-כלים-סניטריים",
  },
];

const diagnosticTools = [
  "מצלמה תרמית לאיתור אזורי רטיבות והפרשי טמפרטורה",
  "מד לחות למיפוי עומק הרטיבות בקירות ובריצוף",
  "בדיקת לחץ לצנרת מים חמים וקרים",
  "מכשיר אקוסטי וחיישן גז לאיתור קווים חיצוניים",
  "מצלמת ביוב לזיהוי שורשים, שברים ושקיעות בקו",
  "ביובית ושטיפה בלחץ לסתימות קשות והצפות",
];

const reasons = [
  { title: "מחירים הוגנים", text: "מחירים ברורים ותמורה מלאה לכסף ללא הפתעות מיותרות", icon: CircleDollarSign },
  { title: "שירות 24/6", text: "זמינים 24 שעות ביממה 6 ימים בשבוע", icon: Clock3 },
  { title: "הגעה מהירה", text: "זמינות גבוהה ופריסה רחבה לכל אזור בו אתה נמצא", icon: Truck },
  { title: "שירות אישי", text: "יחס אישי, הקשבה מלאה ותוצאה ללא פשרות", icon: UserRound },
  { title: "ציוד מתקדם", text: "ציוד טכנולוגי מתקדם לביצוע כל סוגי העבודות", icon: Gauge },
  { title: "ניסיון ומקצועיות", text: "ניסיון של שנים וידע מקצועי ללקוחות מרוצים", icon: ShieldCheck },
];

const steps = [
  { n: "1", title: "פונים אלינו", text: "מחייגים עכשיו או שולחים וואטסאפ עם פרטי התקלה", icon: Phone },
  { n: "2", title: "מאתרים את הבעיה", text: "מגיעים אליכם, מאתרים את הבעיה בדיוק", icon: Search },
  { n: "3", title: "מבצעים פתרון", text: "מגיעים עם הציוד ומטפלים בבעיה מקצועית", icon: Truck },
  { n: "4", title: "שקט ואתם מרוצים", text: "בדיקה סופית, שירות אדיב, מחירים הוגנים ושקט לזמן ארוך", icon: CheckCircle2 },
];

const cities = ["תל אביב", "רמת גן", "גבעתיים", "חולון", "בת ים", "ראשון לציון", "רחובות", "נס ציונה", "אשדוד", "אשקלון", "קריית גת"];

const reviews = [
  { name: "אביב ב.", city: "חולון", text: "פתחו בעיה מורכבת שלא אחרים הצליחו לפתור." },
  { name: "מיכל ל.", city: "פתח תקווה", text: "שירות מעולה, צוות אדיב ומחיר הוגן." },
  { name: "יוסי מ.", city: "תל אביב", text: "הגיעו אליי בחצי שעה, מקצועיים ברמה גבוהה." },
  { name: "דנה ש.", city: "רמת גן", text: "הסבירו בדיוק מה הבעיה לפני העבודה ולא ניסו לנפח את המחיר." },
  { name: "אורן ק.", city: "ראשון לציון", text: "איתרו נזילה שאף אחד לא מצא וסיימו בצורה נקייה ומסודרת." },
  { name: "רותם א.", city: "בת ים", text: "הגיעו מהר לפתיחת סתימה קשה והשאירו הכול נקי אחרי הטיפול." },
  { name: "ליאת ר.", city: "גבעתיים", text: "בדקו רטיבות בלי לשבור סתם, הסבירו מה מקור הנזילה ונתנו פתרון ברור." },
  { name: "משה ד.", city: "אשדוד", text: "הביובית הגיעה בזמן, פתחה קו סתום בחצר והעבודה נעשתה בצורה מסודרת." },
  { name: "שירן כ.", city: "ראשון לציון", text: "שירות רגוע ומקצועי. קיבלנו הסבר לפני כל פעולה והמחיר היה הוגן." },
];

function ButtonRow() {
  return (
    <div className="mt-8 hidden flex-row-reverse gap-5 sm:flex">
      <a href={phoneHref} className="inline-flex min-h-16 items-center justify-center gap-3 rounded-md bg-red-600 px-9 text-xl font-black text-white shadow-2xl shadow-red-950/30 transition hover:bg-red-700">
        <Phone className="h-6 w-6" aria-hidden="true" />
        {phoneLabel}
      </a>
      <a href={whatsappHref} className="inline-flex min-h-16 items-center justify-center gap-3 rounded-md border border-white/25 bg-white/[0.08] px-9 text-xl font-black text-[#f2eadf] shadow-2xl shadow-black/25 backdrop-blur transition hover:bg-white/[0.14]">
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        שליחת הודעה
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#020914] text-white">
      <div className="absolute inset-y-0 right-0 hidden w-[74vw] max-w-[1536px] lg:block" aria-hidden="true">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="74vw"
          className="object-cover object-center brightness-[0.72] contrast-[1.16] saturate-[1.08]"
        />
      </div>
      <div className="absolute inset-0 lg:hidden" aria-hidden="true">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[61%_50%] brightness-[0.7] contrast-[1.16] saturate-[1.08]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,12,0.96)_0%,rgba(2,5,12,0.9)_25%,rgba(2,5,12,0.48)_52%,rgba(2,5,12,0.16)_72%,rgba(2,5,12,0.5)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.25)_0%,rgba(2,9,20,0.18)_42%,rgba(2,9,20,0.86)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_11%,rgba(255,255,255,0.18),transparent_18%),radial-gradient(circle_at_31%_56%,rgba(227,6,19,0.18),transparent_28%)]" aria-hidden="true" />

      <div dir="ltr" className="relative mx-auto grid min-h-[590px] max-w-7xl items-center px-4 pb-8 pt-16 sm:px-6 lg:min-h-[635px] lg:grid-cols-[0.58fr_0.42fr] lg:pt-12">
        <div dir="rtl" className="mx-auto w-full min-w-0 max-w-[620px] text-center lg:mx-0 lg:text-right">
          <p className="mx-auto text-center text-lg font-normal tracking-normal text-[#d9cfbf] drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] sm:text-xl lg:max-w-[620px]">
            שירותי חירום <span className="font-medium text-red-500">24/6</span>
          </p>
          <h1 className="hero-distressed-text mx-auto mt-8 max-w-[22rem] break-words text-[2.45rem] font-black leading-[1.02] [overflow-wrap:anywhere] [text-wrap:balance] min-[390px]:text-[2.55rem] sm:max-w-full sm:text-7xl lg:mx-0 lg:max-w-[620px] lg:text-[4.9rem] xl:text-[5.35rem]">
            גיא האינסטלטור
            <span className="mt-2 block">ושירותי ביובית</span>
          </h1>
          <p className="mx-auto mt-8 max-w-[19rem] text-lg font-bold leading-8 text-[#e6ded2] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)] sm:max-w-[560px] sm:text-3xl sm:leading-[1.45] lg:mx-0">
            פתרונות אינסטלציה, ביובית ושאיבות 24/6 במרכז, בשפלה ובדרום.
          </p>
          <div className="mx-auto mt-10 grid max-w-[22rem] grid-cols-2 border-y border-white/14 py-5 text-center text-[#e9e1d6] sm:max-w-[540px] sm:grid-cols-4 lg:mx-0">
            {["אבחון מדויק", "מענה מהיר", "ציוד מתקדם", "פתרון נקי"].map((item) => (
              <span key={item} className="border-l border-white/14 px-3 text-base font-black leading-6 last:border-l-0">
                <CheckCircle2 className="mx-auto mb-3 h-7 w-7 text-red-500" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
          <ButtonRow />
        </div>
        <div aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-7xl px-4">
        <div className="grid border-y border-white/12 bg-white/[0.025] backdrop-blur-sm md:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex flex-col items-center gap-3 border-b border-white/10 px-5 py-7 text-center last:border-b-0 md:flex-row md:items-start md:gap-4 md:border-b-0 md:border-l md:px-7 md:text-right md:last:border-l-0">
                <Icon className="h-10 w-10 shrink-0 text-red-500" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-black text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="relative overflow-hidden bg-[#020914] px-4 py-24 text-white sm:py-28 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_15%,rgba(14,165,233,0.13),transparent_30%),radial-gradient(circle_at_84%_24%,rgba(239,68,68,0.12),transparent_26%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-base font-black text-red-300">אינסטלטור, ביובית ואיתור נזילות</p>
          <h2 className="cool-heading mt-4 text-4xl font-black leading-tight md:text-6xl">השירותים שלנו</h2>
          <p className="mt-5 text-lg leading-8 text-blue-100 md:text-xl">
            טיפול מדויק בתקלות מים, ניקוז וביוב עם ציוד מתקדם, עבודה נקייה והסבר ברור לפני שמתחילים.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={service.href}
                className="group relative min-h-[360px] overflow-hidden rounded-2xl bg-white/[0.045] text-right shadow-2xl shadow-black/25 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-sky-300/30"
              >
                <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover brightness-[0.56] contrast-[1.12] saturate-[1.08] transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.06),rgba(2,9,20,0.88)),linear-gradient(90deg,rgba(2,9,20,0.22),transparent_60%)]" aria-hidden="true" />
                <div className="relative flex min-h-[360px] flex-col justify-end p-7">
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-xl shadow-red-950/35">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="text-3xl font-black text-white">{service.title}</h3>
                  <p className="mt-4 max-w-sm text-lg leading-8 text-blue-100">{service.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-red-300">
                    לפרטים ושירות
                    <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/אינסטלטור" className="inline-flex min-h-14 items-center gap-3 rounded-md border border-white/20 bg-white/[0.06] px-9 text-lg font-black text-white shadow-xl shadow-black/20 transition hover:bg-white/[0.1]">
            לכל השירותים שלנו
            <ArrowLeft className="h-4 w-4 text-red-500" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PlumberAuthority() {
  return (
    <section className="relative overflow-hidden bg-[#020914] px-4 py-24 text-white md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_26%,rgba(14,165,233,0.12),transparent_28%),radial-gradient(circle_at_82%_42%,rgba(239,68,68,0.15),transparent_30%),linear-gradient(180deg,rgba(2,9,20,0.15),rgba(2,9,20,0.92))]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-base font-black text-red-300 md:text-lg">גיא האינסטלטור ושירותי ביובית</p>
          <h2 className="cool-heading mt-4 text-4xl font-black leading-tight md:text-6xl">
            שירות אינסטלטור 24/6 עם עומק מקצועי, ציוד מתקדם ושפה ברורה.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-blue-100 md:text-xl">
            כשיש תקלה במים, ניקוז או ביוב, חשוב לקבל אינסטלטור שיודע לאבחן לפני שהוא פותח קיר, מחליף חלק או מזמין ציוד כבד. גיא האינסטלטור מטפל בפתיחת סתימות, תיקון נזילות, איתור נזילות מים, לחץ מים, התקנת ברזים וכלים סניטריים, צילום קווי ביוב, ביובית ושאיבת הצפות.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-stretch">
          <div className="relative min-h-[390px] overflow-hidden rounded-3xl bg-white/[0.04] shadow-2xl shadow-black/35 ring-1 ring-white/12 md:min-h-[500px]">
          <Image
            src="/images/cinematic/technician-clog-emergency.png"
            alt="גיא האינסטלטור בעבודת אינסטלציה מקצועית"
            fill
            quality={95}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover object-[50%_36%] brightness-[0.86] contrast-[1.22] saturate-[1.06]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.02),rgba(2,9,20,0.45)),linear-gradient(90deg,rgba(2,9,20,0.52),transparent_62%)]" aria-hidden="true" />
          <div className="absolute bottom-0 right-0 max-w-md p-7 md:p-9">
            <p className="text-sm font-black text-red-300">לא רק פתיחה מהירה</p>
            <h2 className="cool-heading mt-2 text-4xl font-black leading-tight">
              אינסטלטור שמבין את מקור התקלה
            </h2>
            <p className="mt-4 text-lg leading-8 text-blue-100">
              אבחון נכון חוסך שבירה מיותרת, חזרה של הסתימה ונזקי רטיבות יקרים.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/25 md:p-8">
          <div className="divide-y divide-white/10">
            {plumberAuthorityItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group grid gap-5 py-6 transition hover:bg-white/[0.025] sm:grid-cols-[auto_1fr_auto] sm:items-start sm:px-3"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-300/[0.08] ring-1 ring-sky-200/20">
                    <Icon className="h-6 w-6 text-sky-300" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="cool-subheading block text-2xl font-black md:text-3xl">{item.title}</span>
                    <span className="mt-3 block text-base leading-8 text-blue-100 md:text-lg">{item.text}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-black text-red-300 sm:pt-2">
                    לקריאה ושירות
                    <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

function PlumbingSeoDepth() {
  return (
    <section className="relative overflow-hidden bg-[#031022] px-4 py-24 text-white md:py-32">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.2),rgba(2,9,20,0.9)),radial-gradient(circle_at_12%_80%,rgba(139,92,246,0.12),transparent_34%)]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <div className="relative grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="text-lg font-black text-red-300">תקלות אינסטלציה נפוצות</p>
            <h2 className="cool-heading mt-3 text-4xl font-black leading-tight md:text-6xl">
              מה אינסטלטור מקצועי בודק לפני שהוא מתחיל לעבוד?
            </h2>
            <p className="mt-6 text-xl leading-9 text-blue-100">
              הרבה תקלות נראות דומות מבחוץ: מים לא יורדים, ריח ביוב, רטיבות בקיר או לחץ מים חלש. ההבדל נמצא באבחון. אינסטלטור שמגיע עם ניסיון וציוד מתאים יודע להפריד בין לכלוך בסיפון, סתימה בקו, נזילה סמויה, בעיית איטום, תקלה בדוד או בעיה בקו ביוב משותף.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["אינסטלטור 24/6", "פתיחת סתימות", "איתור נזילות", "לחץ מים", "תיקון צנרת"].map((tag) => (
                <span key={tag} className="rounded-full border border-sky-200/20 bg-sky-300/[0.08] px-5 py-2 text-sm font-black text-sky-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-x-10 sm:grid-cols-2">
            {plumbingProblems.map((problem, index) => (
              <Link
                key={problem.title}
                href={problem.href}
                className="group border-t border-white/10 py-8 transition hover:border-sky-300/45"
              >
                <span className="text-sm font-black text-red-300">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-3xl font-black text-sky-200">{problem.title}</h3>
                <p className="mt-4 text-base leading-8 text-blue-100">{problem.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-red-300">
                  מדריך מקצועי בנושא
                  <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DiagnosticsAuthority() {
  return (
    <section className="relative overflow-hidden bg-[#020914] px-4 py-24 text-white md:py-32">
      <Image
        src="/images/cinematic/pipe-camera-field-cinematic.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20 brightness-[0.6] contrast-[1.2]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,9,20,0.98),rgba(2,9,20,0.78),rgba(2,9,20,0.98)),radial-gradient(circle_at_50%_40%,rgba(14,165,233,0.16),transparent_35%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-lg font-black text-red-300">ציוד מתקדם, פחות ניחושים</p>
          <h2 className="cool-heading text-4xl font-black leading-tight md:text-6xl">
            אינסטלטור טוב לא מתחיל בשבירה. הוא מתחיל בבדיקה.
          </h2>
          <p className="mt-6 text-xl leading-9 text-blue-100">
            לקוח שמחפש אינסטלטור צריך לדעת שיש הבדל בין טיפול מהיר שמעלים סימפטום לבין פתרון נכון של מקור התקלה. לכן בודקים את התשתית, את נקודות הניקוז, את לחץ המים ואת הסימנים בשטח לפני שבוחרים איך לטפל.
          </p>
          <div className="mt-10 grid gap-x-8 gap-y-0 sm:grid-cols-2">
            {diagnosticTools.map((tool) => (
              <div key={tool} className="flex items-start gap-4 border-t border-sky-200/15 py-5 text-base font-bold leading-7 text-blue-50">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/[0.065] p-8 shadow-2xl shadow-black/35 ring-1 ring-white/12 backdrop-blur md:p-10">
          <h3 className="text-3xl font-black text-white">מתי חייבים אבחון מקצועי?</h3>
          <div className="mt-6 space-y-5 text-lg leading-8 text-blue-100">
            <p>
              אם הסתימה חוזרת, אם יש ריח ביוב אחרי ניקוי, אם יש רטיבות בלי מקור ברור, אם חשבון המים קפץ או אם מים עולים מכמה נקודות בבית, זה כבר לא מקרה של “ננסה חומר ונראה”.
            </p>
            <p>
              במקרים כאלה אינסטלטור מקצועי בודק את התשתית, את נקודות הניקוז, את לחץ המים ואת הסימנים בשטח, ורק אז בוחר פתרון: פתיחה, תיקון נקודתי, שטיפת קו, צילום ביוב, איתור נזילה או ביובית.
            </p>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/איתור-נזילות" className="inline-flex min-h-14 items-center justify-center rounded-md bg-white px-6 text-base font-black text-blue-950">
              איתור נזילות
            </Link>
            <Link href="/צילום-קווי-ביוב" className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/20 px-6 text-base font-black text-white">
              צילום קווי ביוב
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-[#020914] px-4 py-24 text-white md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/15 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(96,165,250,0.12),transparent_36%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-base font-black text-red-300">אמון, מהירות ושקט אחרי העבודה</p>
          <h2 className="cool-heading mt-4 text-4xl font-black leading-tight md:text-6xl">למה לבחור בגיא האינסטלטור?</h2>
        </div>
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div key={reason.title} className="border-t border-white/10 pt-7">
                <Icon className="h-11 w-11 text-red-500" aria-hidden="true" />
                <h3 className="mt-5 text-3xl font-black">{reason.title}</h3>
                <p className="mt-3 max-w-sm text-lg leading-8 text-blue-100">{reason.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="relative overflow-hidden bg-[#020914] px-4 py-24 text-white md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_8%,rgba(239,68,68,0.1),transparent_28%),radial-gradient(circle_at_76%_72%,rgba(14,165,233,0.12),transparent_34%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
        <div>
          <p className="text-base font-black text-red-300">תהליך עבודה ברור</p>
          <h2 className="cool-heading mt-4 text-4xl font-black leading-tight md:text-6xl">איך אנחנו עובדים?</h2>
          <p className="mt-6 text-xl leading-9 text-blue-100">
            פחות רעש, יותר סדר: מבינים את התקלה, בוחרים ציוד מתאים, מטפלים נקי ומשאירים הסבר ברור.
          </p>
        </div>
        <div className="border-y border-white/10">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.n} className="grid gap-5 border-b border-white/10 py-8 last:border-b-0 sm:grid-cols-[4.5rem_auto_1fr] sm:items-start">
                <span className="text-5xl font-black leading-none text-red-500/85">{step.n}</span>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.07] ring-1 ring-white/12">
                  <Icon className="h-7 w-7 text-sky-200" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-2xl font-black text-white">{step.title}</span>
                  <span className="mt-3 block text-lg leading-8 text-blue-100">{step.text}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section className="relative overflow-hidden bg-[#020914] px-4 py-24 text-white md:py-32">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,16,34,0.35),rgba(2,9,20,0.94)),radial-gradient(circle_at_82%_20%,rgba(239,68,68,0.12),transparent_28%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <div className="rounded-3xl bg-white/[0.045] p-7 shadow-2xl shadow-black/25 ring-1 ring-white/10 md:p-9">
          <p className="text-base font-black text-red-300">פריסה רחבה</p>
          <h2 className="cool-heading mt-3 text-4xl font-black leading-tight md:text-5xl">אזורי שירות</h2>
          <p className="mt-5 text-lg leading-8 text-blue-100">
            שירות אינסטלטור וביובית במרכז, בשפלה ובדרום, עם זמינות גבוהה לתקלות דחופות.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {cities.map((city, index) => (
              <Link key={`${city}-${index}`} href={`/אינסטלטור-ב${city.replaceAll(" ", "-")}`} className="flex min-h-[3.25rem] items-center justify-center gap-2 rounded-md bg-white/[0.06] px-4 text-sm font-black text-blue-50 ring-1 ring-white/10 transition hover:bg-sky-300/[0.08] hover:ring-sky-300/25">
                <MapPin className="h-4 w-4 text-red-500" aria-hidden="true" />
                {city}
              </Link>
            ))}
          </div>
          <Link href="/אזורי-שירות" className="mt-5 flex min-h-14 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.04] text-base font-black transition hover:bg-white/[0.08]">
            לכל אזורי השירות
            <ArrowLeft className="h-4 w-4 text-red-500" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-[1.05fr_0.95fr]">
          <a
            href={googleMapsHref}
            target="_blank"
            rel="noreferrer"
            className="group relative min-h-[360px] overflow-hidden rounded-3xl bg-[#d7e0da] shadow-2xl shadow-black/25 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-red-400/40"
            aria-label="פתח את אזורי השירות בגוגל מפות"
          >
            <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(30deg,rgba(30,64,175,.18)_1px,transparent_1px),linear-gradient(110deg,rgba(15,118,110,.14)_1px,transparent_1px)] [background-size:42px_42px]" aria-hidden="true" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-52 w-52 rounded-full border border-red-500/50 bg-red-500/10">
                <div className="absolute inset-8 rounded-full border border-red-500/60 bg-red-500/10" />
                <div className="absolute inset-16 rounded-full border border-red-500/80 bg-red-500/15" />
                <MapPin className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 text-red-600" aria-hidden="true" />
              </div>
            </div>
            <span className="absolute bottom-5 left-1/2 inline-flex min-h-12 -translate-x-1/2 items-center justify-center gap-2 rounded-full bg-[#020914]/90 px-6 text-sm font-black text-white shadow-2xl shadow-black/35 ring-1 ring-white/15 backdrop-blur transition group-hover:bg-red-600">
              פתח בגוגל מפות
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>

          <div className="flex flex-col justify-center rounded-3xl bg-white/[0.045] p-8 shadow-2xl shadow-black/20 ring-1 ring-white/10">
            <h2 className="cool-heading text-4xl font-black leading-tight">שירות בפריסה רחבה</h2>
            <p className="mt-5 text-xl leading-9 text-blue-100">אנחנו מגיעים מהר לכל מקום באזור המרכז והסביבה.</p>
            <a href={phoneHref} className="mt-8 inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-red-600 px-8 text-lg font-black text-white shadow-xl shadow-red-950/25 transition hover:bg-red-700">
              חייג עכשיו
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsFaq() {
  return (
    <section className="bg-[#020914] px-4 py-24 text-white md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="lg:-mt-4">
          <p className="text-base font-black text-red-300">אמון מהשטח</p>
          <h2 className="cool-heading mt-3 text-4xl font-black leading-tight md:text-5xl">לקוחות מספרים</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 shadow-xl shadow-black/15 transition hover:-translate-y-0.5 hover:border-sky-300/25">
                <div className="flex gap-1 text-red-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-5 min-h-[5rem] text-lg font-bold leading-8 text-blue-50">“{review.text}”</p>
                <p className="mt-5 text-lg font-black">{review.name}</p>
                <p className="text-sm text-blue-200">{review.city}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/[0.045] p-7 shadow-2xl shadow-black/20 ring-1 ring-white/10 md:p-9">
          <p className="text-base font-black text-red-300">מידע לפני שמזמינים</p>
          <h2 className="cool-heading mt-3 text-4xl font-black leading-tight md:text-5xl">שאלות נפוצות</h2>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {homeFaq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-black">
                  {item.question}
                  <CirclePlus className="h-5 w-5 shrink-0 text-sky-200" aria-hidden="true" />
                </summary>
                <p className="mt-4 text-base leading-8 text-blue-100">{item.answer}</p>
              </details>
            ))}
          </div>
          <Link href="/צור-קשר" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md border border-white/15 px-8 font-black transition hover:bg-white/[0.08]">
            לכל השאלות
          </Link>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#020914] px-4 py-24 text-white md:py-32">
      <Image src={vanImage} alt="" fill sizes="100vw" className="object-cover object-[center_42%] brightness-[0.48] contrast-[1.16] saturate-[1.08]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,9,20,0.96),rgba(2,9,20,0.72),rgba(2,9,20,0.92)),linear-gradient(180deg,rgba(2,9,20,0.24),rgba(2,9,20,0.9))]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:items-center">
        <div className="rounded-3xl bg-white/[0.06] p-8 shadow-2xl shadow-black/30 ring-1 ring-white/12 backdrop-blur">
          <Headphones className="h-14 w-14 text-red-500" aria-hidden="true" />
          <p className="mt-5 text-2xl font-black">חייג עכשיו 24/6</p>
          <p className="mt-3 text-lg leading-8 text-blue-100">איש מקצוע מהיר לכל שאלה ובקשה</p>
        </div>

        <div>
          <h2 className="cool-heading text-4xl font-black leading-tight md:text-6xl">
            סתימה? הצפה? בעיית אינסטלציה?
            <span className="block">אנחנו כאן בשבילך <span className="text-red-500">24/6</span></span>
          </h2>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-blue-100">
            אינסטלטור וביובית עם ציוד מתקדם, הגעה מהירה והסבר ברור לפני תחילת העבודה.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href={whatsappHref} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-emerald-500 px-10 text-lg font-black text-white shadow-xl shadow-emerald-950/25 transition hover:bg-emerald-600">שלח וואטסאפ</a>
            <a href={phoneHref} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-red-600 px-10 text-lg font-black text-white shadow-xl shadow-red-950/25 transition hover:bg-red-700">חייג עכשיו</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeSections() {
  return (
    <>
      <Hero />
      <Services />
      <PlumberAuthority />
      <WhyUs />
      <PlumbingSeoDepth />
      <DiagnosticsAuthority />
      <Process />
      <Areas />
      <ReviewsFaq />
      <FinalCTA />
    </>
  );
}

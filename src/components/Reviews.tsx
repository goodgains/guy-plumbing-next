import { Star } from "lucide-react";

const reviews = [
  {
    name: "ועד בית, רמת גן",
    text: "הייתה סתימה בקו הראשי והמים התחילו לעלות בחצר. הגיעו עם ביובית, פתחו את הקו והסבירו בדיוק מה גרם לזה.",
  },
  {
    name: "משפחה פרטית, חולון",
    text: "נזילה בקיר שהלחיצה אותנו מאוד. הבדיקה הייתה מסודרת, בלי לשבור סתם, וקיבלנו הסבר ברור לפני התיקון.",
  },
  {
    name: "בעל עסק, תל אביב",
    text: "סתימה במטבח העסק בזמן הכי לא מתאים. הגיעו מהר, עבדו נקי והשאירו אותנו עם קו פתוח והסבר איך למנוע חזרה.",
  },
];

export function Reviews() {
  return (
    <section className="relative overflow-hidden bg-[#061226] py-24 text-white md:py-36">
      <div className="absolute inset-0 soft-grid opacity-30" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#eef3f8]/10 to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="max-w-5xl">
          <p className="text-lg font-black text-red-300">לקוחות מספרים</p>
          <h2 className="mt-4 text-5xl font-black leading-[1.04] text-white md:text-7xl">
            שירות שאפשר לסמוך עליו בשעת לחץ
          </h2>
          <p className="mt-7 max-w-4xl text-2xl leading-10 text-blue-100">
            בתקלות מים וביוב, מהירות חשובה, אבל גם דרך העבודה: להגיע עם ציוד, להסביר בגובה העיניים ולהשאיר אחריכם מקום שעובד.
          </p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="glass-panel rounded-lg p-8 text-white md:p-10"
            >
              <div className="flex gap-1 text-amber-500" aria-label="דירוג חמישה כוכבים">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-6 w-6 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-8 text-2xl leading-10 text-blue-50">
                {review.text}
              </blockquote>
              <figcaption className="mt-8 text-lg font-black text-white">
                {review.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

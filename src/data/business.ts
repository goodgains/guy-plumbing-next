export const business = {
  name: "גיא אינסטלציה וביובית",
  legalName: "גיא אינסטלציה וביובית",
  phone: "052-887-8875",
  whatsapp: "972528878875",
  baseUrl: "https://www.guy-plumber.co.il",
  email: "",
  description:
    "שירותי אינסטלציה, ביובית, פתיחת סתימות, איתור נזילות, צילום קווי ביוב ושאיבות חירום 24/7.",
  serviceAreas: [
    "מרכז",
    "שפלה",
    "דרום",
    "תל אביב",
    "רמת גן",
    "גבעתיים",
    "חולון",
    "בת ים",
    "ראשון לציון",
    "רחובות",
    "אשדוד",
    "אשקלון",
    "קריית גת",
  ],
  address: {
    addressCountry: "IL",
    addressRegion: "מרכז, שפלה ודרום",
  },
} as const;

export const phoneHref = business.phone ? `tel:${business.phone}` : "/צור-קשר";
export const whatsappHref = business.whatsapp ? `https://wa.me/${business.whatsapp}` : "/צור-קשר";
export const phoneLabel = business.phone || "חייג עכשיו";
export const whatsappLabel = business.whatsapp || "שלח וואטסאפ";

import type { Metadata } from "next";
import { business } from "@/data/business";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const allowIndexing = process.env.ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  metadataBase: new URL(business.baseUrl),
  title: {
    default: "גיא האינסטלטור ושירותי ביובית 24/6 | גיא אינסטלציה וביובית",
    template: "%s | גיא אינסטלציה וביובית",
  },
  description:
    "גיא האינסטלטור ושירותי ביובית 24/6: פתיחת סתימות, שאיבות ביוב, איתור נזילות, צילום קווי ביוב ושאיבת הצפות במרכז, בשפלה ובדרום.",
  applicationName: business.name,
  openGraph: {
    title: "גיא האינסטלטור ושירותי ביובית 24/6",
    description:
      "שירות מהיר, מקצועי ואמין לפתיחת סתימות, שאיבות ביוב, איתור נזילות, צילום קווי ביוב ושאיבת הצפות.",
    url: business.baseUrl,
    siteName: business.name,
    locale: "he_IL",
    type: "website",
    images: [
      {
        url: "/images/field/sewer-jetting-van.jpeg",
        width: 1200,
        height: 630,
        alt: "גיא אינסטלציה וביובית",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "גיא האינסטלטור ושירותי ביובית 24/6",
    description:
      "אינסטלטור וביובית 24/6 לפתיחת סתימות, איתור נזילות, שאיבות ביוב וצילום קווי ביוב.",
    images: ["/images/field/sewer-jetting-van.jpeg"],
  },
  robots: allowIndexing
    ? {
        index: true,
        follow: true,
      }
    : {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <EmergencyBanner />
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <WhatsAppButton floating />
        <MobileStickyCTA />
      </body>
    </html>
  );
}

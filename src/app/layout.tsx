import type { Metadata } from "next";
import { business } from "@/data/business";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const isPreviewDeployment = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

export const metadata: Metadata = {
  metadataBase: new URL(business.baseUrl),
  title: {
    default: "אינסטלטור וביובית 24/7 | גיא אינסטלציה וביובית",
    template: "%s | גיא אינסטלציה וביובית",
  },
  description:
    "שירות אינסטלטור וביובית 24/7 לפתיחת סתימות, שאיבות ביוב, איתור נזילות, צילום קווי ביוב ושאיבת הצפות.",
  applicationName: business.name,
  openGraph: {
    title: "אינסטלטור וביובית 24/7",
    description:
      "שירות מהיר, מקצועי ואמין לפתיחת סתימות, שאיבות ביוב, איתור נזילות וצילום קווי ביוב.",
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
  robots: isPreviewDeployment
    ? {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      }
    : {
        index: true,
        follow: true,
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

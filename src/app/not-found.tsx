import Link from "next/link";
import { PhoneButton } from "@/components/PhoneButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function NotFound() {
  return (
    <main className="cinematic-section min-h-[70vh] py-20 text-white">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <p className="text-sm font-black text-red-300">404</p>
        <h1 className="mt-3 text-4xl font-black text-white">העמוד לא נמצא</h1>
        <p className="mt-4 text-lg leading-8 text-blue-100">
          ייתכן שהקישור השתנה או שהעמוד אינו קיים יותר. אפשר לחזור לעמוד הבית או
          ליצור קשר לשירות מהיר.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/15"
          >
            חזרה לעמוד הבית
          </Link>
          <PhoneButton label="חייג עכשיו" />
          <WhatsAppButton />
        </div>
      </div>
    </main>
  );
}

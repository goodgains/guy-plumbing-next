import Link from "next/link";
import { PhoneButton } from "@/components/PhoneButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function NotFound() {
  return (
    <main className="bg-slate-50 py-20">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <p className="text-sm font-black text-red-600">404</p>
        <h1 className="mt-3 text-4xl font-black text-blue-950">העמוד לא נמצא</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          ייתכן שהקישור השתנה במסגרת המעבר מהאתר הישן. אפשר לחזור לעמוד הבית או
          ליצור קשר לשירות מהיר.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-blue-950 px-5 py-3 text-sm font-bold text-white hover:bg-blue-900"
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

import Link from "next/link";
import { Menu, Phone, Wrench } from "lucide-react";
import { business, phoneHref, phoneLabel } from "@/data/business";

const navItems = [
  { href: "/אינסטלטור", label: "אינסטלטור" },
  { href: "/ביובית", label: "ביובית" },
  { href: "/פתיחת-סתימות", label: "פתיחת סתימות" },
  { href: "/איתור-נזילות", label: "איתור נזילות" },
  { href: "/צילום-קווי-ביוב", label: "צילום קווים" },
  { href: "/blog", label: "בלוג" },
  { href: "/צור-קשר", label: "צור קשר" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/60 bg-white/90 shadow-xl shadow-slate-900/5 backdrop-blur-xl">
      <div dir="ltr" className="relative mx-auto flex min-h-20 w-full max-w-7xl flex-row-reverse items-center justify-between gap-3 px-4 py-4 sm:min-h-0 sm:gap-5">
        <Link
          href="/"
          dir="rtl"
          className="absolute left-20 right-20 top-1/2 block min-w-0 -translate-y-1/2 text-center sm:static sm:inset-auto sm:flex sm:flex-1 sm:translate-y-0 sm:items-center sm:gap-3 sm:overflow-hidden sm:text-right"
          aria-label={business.name}
        >
          <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-950 text-white shadow-2xl shadow-blue-950/20 sm:inline-flex sm:h-12 sm:w-12">
            <Wrench className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="block min-w-0 leading-tight sm:flex sm:flex-1 sm:flex-col">
            <span className="hidden truncate text-lg font-black text-blue-950 sm:block">{business.name}</span>
            <span className="text-sm font-black text-blue-950 sm:hidden">גיא ביובית</span>
            <span className="hidden truncate text-sm font-bold text-slate-500 sm:block">אינסטלציה וביובית 24/7</span>
          </span>
        </Link>

        <nav dir="rtl" className="hidden items-center gap-1 lg:flex" aria-label="ניווט ראשי">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2.5 text-base font-black text-slate-700 transition hover:bg-blue-950 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div dir="rtl" className="hidden items-center gap-2 sm:flex">
          <a
            href={phoneHref}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-base font-black text-white shadow-2xl shadow-red-900/20 transition hover:-translate-y-0.5 hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span>{phoneLabel}</span>
          </a>
        </div>

        <details dir="rtl" className="group absolute left-4 top-1/2 shrink-0 -translate-y-1/2 sm:relative sm:left-auto sm:top-auto sm:translate-y-0 lg:hidden">
          <summary className="flex h-12 w-12 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-950 shadow-lg shadow-slate-200/60 transition hover:bg-blue-50">
            <Menu className="h-6 w-6" aria-hidden="true" />
            <span className="sr-only">פתח תפריט</span>
          </summary>
          <div className="absolute left-0 top-16 w-80 rounded-lg border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-xl">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-4 py-4 text-base font-black text-slate-700 hover:bg-blue-50 hover:text-blue-950"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={phoneHref}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-4 text-base font-black text-white"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span>חייג עכשיו</span>
            </a>
          </div>
        </details>
      </div>
    </header>
  );
}

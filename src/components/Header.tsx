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
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:gap-5">
        <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden pr-6 sm:gap-3 sm:pr-0" aria-label={business.name}>
          <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-950 text-white shadow-2xl shadow-blue-950/20 sm:inline-flex sm:h-12 sm:w-12">
            <Wrench className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className="truncate text-sm font-black text-blue-950 min-[380px]:text-base sm:text-lg">{business.name}</span>
            <span className="truncate text-[11px] font-bold text-slate-500 min-[380px]:text-xs sm:text-sm">אינסטלציה וביובית 24/7</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="ניווט ראשי">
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

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href={phoneHref}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-base font-black text-white shadow-2xl shadow-red-900/20 transition hover:-translate-y-0.5 hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span>{phoneLabel}</span>
          </a>
        </div>

        <details className="group relative shrink-0 lg:hidden">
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

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Wrench } from "lucide-react";
import { business } from "@/data/business";

const navItems = [
  { href: "/", label: "דף הבית" },
  { href: "/אינסטלטור", label: "אינסטלציה" },
  { href: "/איתור-נזילות", label: "איתור נזילות" },
  { href: "/ביובית", label: "ביובית" },
  { href: "/פתיחת-סתימות", label: "פתיחת סתימות" },
  { href: "/אזורי-שירות", label: "אזורי שירות" },
  { href: "/גלריה", label: "גלריה" },
  { href: "/blog", label: "בלוג" },
  { href: "/צור-קשר", label: "צור קשר" },
];

export function Header() {
  const pathname = decodeURIComponent(usePathname() || "/");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#020914]/95 text-white shadow-2xl shadow-black/30 backdrop-blur-xl">
      <div dir="ltr" className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between px-4">
        <details className="group relative">
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-md border border-white/18 bg-white/[0.06] text-white transition hover:bg-white/[0.12]">
            <Menu className="h-6 w-6" aria-hidden="true" />
            <span className="sr-only">פתח תפריט</span>
          </summary>
          <div className="absolute left-0 top-14 w-72 rounded-lg border border-white/12 bg-[#071226]/95 p-3 shadow-2xl backdrop-blur-xl">
            {navItems.map((item) => (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className="block rounded-md px-4 py-3 text-base font-black text-blue-50 hover:bg-white/[0.08]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </details>

        <nav dir="rtl" className="hidden items-center gap-6 lg:flex" aria-label="ניווט ראשי">
          {navItems.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className={`relative py-2 text-[15px] font-black transition hover:text-white ${
                  isActive
                    ? "text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-red-500"
                    : "text-blue-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/" dir="rtl" className="flex min-w-0 max-w-[48px] items-center gap-3 text-right sm:max-w-none" aria-label={business.name}>
          <div className="min-w-0 leading-tight">
            <p className="sr-only sm:hidden">גיא 24/6</p>
            <p className="hidden truncate text-xl font-black text-white sm:block">גיא האינסטלטור</p>
            <p className="hidden truncate text-lg font-black text-white sm:block">
              ושירותי ביובית <span className="text-red-500">24/6</span>
            </p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg text-red-500 sm:h-12 sm:w-12">
            <Wrench className="h-9 w-9 sm:h-11 sm:w-11" strokeWidth={2.4} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </header>
  );
}

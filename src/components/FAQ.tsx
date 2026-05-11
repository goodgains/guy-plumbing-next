import type { FAQItem } from "@/data/services";
import { SectionHeading } from "./SectionHeading";

export function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <section className="cinematic-section relative overflow-hidden py-20 text-white md:py-32">
      <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#061226] to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4">
        <SectionHeading
          eyebrow="שאלות נפוצות"
          title="תשובות קצרות לפני שמזמינים שירות"
          align="center"
          tone="light"
        />
        <div className="mt-14 space-y-4">
          {items.map((item) => (
            <details key={item.question} className="group dark-card rounded-lg p-5 transition open:border-sky-300/30 md:p-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-black text-white">
                <span>{item.question}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-3xl leading-none text-sky-300 transition group-open:rotate-45 group-open:bg-sky-400/20 group-open:text-white">
                  +
                </span>
              </summary>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

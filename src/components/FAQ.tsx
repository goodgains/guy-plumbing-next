import type { FAQItem } from "@/data/services";
import { SectionHeading } from "./SectionHeading";

export function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <section className="relative overflow-hidden bg-[#f6f8fb] py-20 md:py-32">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4">
        <SectionHeading
          eyebrow="שאלות נפוצות"
          title="תשובות קצרות לפני שמזמינים שירות"
          align="center"
        />
        <div className="mt-14 space-y-4">
          {items.map((item) => (
            <details key={item.question} className="group rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/60 transition open:border-blue-950/20 open:shadow-2xl open:shadow-slate-300/50 md:p-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-black text-blue-950">
                <span>{item.question}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-3xl leading-none text-red-600 transition group-open:rotate-45 group-open:bg-red-50">
                  +
                </span>
              </summary>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { FAQItem } from "@/data/services";
import { SectionHeading } from "./SectionHeading";

export function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading
          eyebrow="שאלות נפוצות"
          title="תשובות קצרות לפני שמזמינים שירות"
          align="center"
        />
        <div className="mt-14 divide-y divide-slate-200 border-y border-slate-200">
          {items.map((item) => (
            <details key={item.question} className="group py-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-black text-blue-950">
                <span>{item.question}</span>
                <span className="text-3xl leading-none text-red-600 transition group-open:rotate-45">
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

import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/data/business";

type WhatsAppButtonProps = {
  floating?: boolean;
  label?: string;
  className?: string;
};

export function WhatsAppButton({
  floating = false,
  label = "שלח וואטסאפ",
  className = "",
}: WhatsAppButtonProps) {
  if (floating) {
    return (
      <a
        href={whatsappHref}
        aria-label="שלח וואטסאפ"
        className={`fixed bottom-7 left-7 z-50 hidden h-[72px] w-[72px] items-center justify-center rounded-lg bg-emerald-500 text-white shadow-2xl shadow-emerald-950/30 transition hover:-translate-y-1 hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 md:inline-flex ${className}`}
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      href={whatsappHref}
      aria-label={label}
      className={`inline-flex min-h-16 items-center justify-center gap-3 rounded-lg bg-emerald-500 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-emerald-950/20 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

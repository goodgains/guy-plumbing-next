import { Phone } from "lucide-react";
import { phoneHref } from "@/data/business";

type PhoneButtonProps = {
  label?: string;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

const variants = {
  primary:
    "bg-red-600 text-white shadow-2xl shadow-red-950/25 hover:bg-red-700 focus-visible:outline-red-700",
  secondary:
    "bg-blue-950 text-white shadow-2xl shadow-blue-950/20 hover:bg-blue-900 focus-visible:outline-blue-950",
  light:
    "bg-white text-blue-950 shadow-2xl shadow-blue-950/10 ring-1 ring-blue-100 hover:bg-blue-50 focus-visible:outline-blue-950",
};

export function PhoneButton({
  label = "חייג עכשיו",
  variant = "primary",
  className = "",
}: PhoneButtonProps) {
  return (
    <a
      href={phoneHref}
      aria-label={label}
      className={`inline-flex min-h-16 items-center justify-center gap-3 rounded-lg px-8 py-4 text-lg font-black transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

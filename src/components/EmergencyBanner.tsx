import { Phone } from "lucide-react";
import { phoneHref } from "@/data/business";

export function EmergencyBanner() {
  return (
    <div className="w-full bg-[linear-gradient(90deg,#b9000b,#e30613,#ff2632)] text-white">
      <div dir="ltr" className="mx-auto flex max-w-7xl items-center justify-start px-4 py-2 text-sm font-black sm:text-base">
        <a href={phoneHref} dir="rtl" className="inline-flex items-center gap-2">
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span>חייג עכשיו מהיר 24/6</span>
        </a>
      </div>
    </div>
  );
}

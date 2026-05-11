import { MessageCircle, Phone } from "lucide-react";
import { phoneHref, whatsappHref } from "@/data/business";

export function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 max-w-full overflow-hidden border-t border-white/20 bg-blue-950/95 p-3 shadow-2xl backdrop-blur md:hidden" dir="ltr">
      <div className="grid w-full max-w-[390px] grid-cols-2 gap-2">
        <a
          href={whatsappHref}
          dir="rtl"
          className="inline-flex min-h-16 min-w-0 items-center justify-center gap-2 rounded-md bg-emerald-500 px-3 text-sm font-black text-white shadow-lg min-[390px]:text-base"
        >
          <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="truncate">וואטסאפ</span>
        </a>
        <a
          href={phoneHref}
          dir="rtl"
          className="inline-flex min-h-16 min-w-0 items-center justify-center gap-2 rounded-md bg-red-600 px-3 text-sm font-black text-white shadow-lg min-[390px]:text-base"
        >
          <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="truncate">חייג עכשיו</span>
        </a>
      </div>
    </div>
  );
}

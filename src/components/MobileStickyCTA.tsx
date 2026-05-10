import { MessageCircle, Phone } from "lucide-react";
import { phoneHref, whatsappHref } from "@/data/business";

export function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 max-w-full overflow-hidden border-t border-white/20 bg-blue-950/95 p-3 shadow-2xl backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={phoneHref}
          className="inline-flex min-h-16 min-w-0 items-center justify-center gap-2 rounded-md bg-red-600 px-3 text-base font-black text-white shadow-lg"
        >
          <Phone className="h-6 w-6" aria-hidden="true" />
          <span>חייג עכשיו</span>
        </a>
        <a
          href={whatsappHref}
          className="inline-flex min-h-16 min-w-0 items-center justify-center gap-2 rounded-md bg-emerald-500 px-3 text-base font-black text-white shadow-lg"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
          <span>וואטסאפ</span>
        </a>
      </div>
    </div>
  );
}

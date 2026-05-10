import { Clock3 } from "lucide-react";
import { PhoneButton } from "./PhoneButton";

export function EmergencyBanner() {
  return (
    <div className="w-full overflow-hidden bg-[linear-gradient(90deg,#b8000b,#e30613,#ff2330)] text-white shadow-2xl shadow-red-950/20">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center gap-3 px-4 py-2.5 text-center text-sm font-black sm:justify-between sm:py-3 sm:text-right sm:text-base">
        <div className="inline-flex min-w-0 max-w-full items-center justify-center gap-2">
          <Clock3 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="min-w-0 leading-6">זמינים 24/7 לתקלות חירום, הצפות, סתימות ונזילות</span>
        </div>
        <div className="hidden sm:block">
          <PhoneButton
            label="חייג עכשיו לשירות מהיר"
            variant="light"
            className="min-h-12 rounded-lg px-5 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}

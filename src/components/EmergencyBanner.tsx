import { Clock3 } from "lucide-react";
import { PhoneButton } from "./PhoneButton";

export function EmergencyBanner() {
  return (
    <div className="w-full overflow-hidden bg-[linear-gradient(90deg,#b8000b,#e30613,#ff2330)] text-white shadow-2xl shadow-red-950/20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 text-center text-base font-black sm:flex-row sm:text-right">
        <div className="inline-flex items-center gap-2">
          <Clock3 className="h-5 w-5" aria-hidden="true" />
          <span>זמינים 24/7 לתקלות חירום, הצפות, סתימות ונזילות</span>
        </div>
        <PhoneButton
          label="חייג עכשיו לשירות מהיר"
          variant="light"
          className="min-h-12 rounded-lg px-5 py-2 text-sm"
        />
      </div>
    </div>
  );
}

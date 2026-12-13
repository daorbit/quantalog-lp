import { IconClock, IconLock, IconVideo } from "@tabler/icons-react";
import { BOOKING, DEFAULT_DAY, HOST, longDay, slotsFor } from "./booking-data";

const SLOTS = slotsFor(DEFAULT_DAY).slice(0, 6);
const PICKED = SLOTS[2];

export function BookingCompact() {
  return (
    <div className="bm-window">
      <div className="bm-window-bar">
        <span className="bm-url">
          <IconLock className="h-3 w-3 shrink-0" />
          <span className="truncate">{HOST.url}</span>
        </span>
      </div>
      <div className="p-5">
        <p className="text-[13px] text-fg-muted">{HOST.name}</p>
        <p className="mt-0.5 text-[19px] font-semibold tracking-[-0.02em]">{BOOKING.title}</p>
        <p className="mt-2 flex items-center gap-3 text-[13px] text-fg-muted">
          <span className="inline-flex items-center gap-1">
            <IconClock className="h-3.5 w-3.5" />
            {BOOKING.duration}
          </span>
          <span className="inline-flex items-center gap-1">
            <IconVideo className="h-3.5 w-3.5" />
            Google Meet
          </span>
        </p>
        <p className="mt-5 text-[13px] font-semibold">{longDay(DEFAULT_DAY)}</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {SLOTS.map((slot) => (
            <span key={slot} className={slot === PICKED ? "bm-slot bm-slot--picked" : "bm-slot"}>
              {slot}
            </span>
          ))}
        </div>
        <span className="bm-slot bm-slot--confirm mt-3">Confirm {PICKED}</span>
        <p className="mt-3 text-center text-[12px] text-fg-faint">{BOOKING.zone}</p>
      </div>
    </div>
  );
}

"use client";

import { BatteryCharging, SignalHigh, Wifi } from "lucide-react";

export function StatusHeader() {
  const now = new Date();
  const formattedTime = Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit"
  }).format(now);

  return (
    <header className="flex items-center justify-between px-6 pb-4 pt-6 text-sm text-white/70">
      <span>{formattedTime}</span>
      <div className="flex items-center gap-2">
        <Wifi className="h-4 w-4" />
        <SignalHigh className="h-4 w-4" />
        <BatteryCharging className="h-4 w-4" />
      </div>
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/business-hours";
import { restaurant } from "@/lib/data";

/** Live open/closed badge computed in Pacific Time (client-side so it's never stale from a cached build). */
export default function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const tick = () => setStatus(getOpenStatus(restaurant.hours, restaurant.holidays, restaurant.timezone));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (!status) return <span className={`inline-block h-9 w-40 animate-pulse rounded-full bg-offwhite/10 ${className}`} aria-hidden="true" />;

  return (
    <span className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-bold ${status.open ? "bg-emerald-500/15 text-emerald-300" : "bg-offwhite/10 text-offwhite/80"} ${className}`} role="status">
      <span className="relative flex h-2.5 w-2.5">
        {status.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${status.open ? "bg-emerald-400" : "bg-offwhite/40"}`} />
      </span>
      {status.label}
      {status.detail && <span className="font-medium opacity-70">· {status.detail}</span>}
      {status.holiday && <span className="font-medium opacity-70">({status.holiday})</span>}
    </span>
  );
}

export function TodayRow({ day, children }: { day: string; children: React.ReactNode }) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: restaurant.timezone }).format(new Date()));
  }, []);
  const isToday = today === day;
  return (
    <li className={`flex items-center justify-between rounded-xl px-4 py-3 ${isToday ? "bg-flame text-char" : "border-b border-offwhite/10"}`} aria-current={isToday ? "date" : undefined}>
      {children}
    </li>
  );
}

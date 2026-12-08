import type { DayHours, Holiday } from "./types";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type ZonedNow = { dayIndex: number; minutes: number; isoDate: string };

export function zonedNow(timeZone: string, date = new Date()): ZonedNow {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    dayIndex: DAYS.indexOf(get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    isoDate: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export function formatTime(hhmm: string | null) {
  if (!hhmm) return "";
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export type OpenStatus = {
  open: boolean;
  label: string;
  detail: string;
  todayName: string;
  holiday?: string;
};

export function getOpenStatus(hours: DayHours[], holidays: Holiday[], timeZone: string, date = new Date()): OpenStatus {
  const now = zonedNow(timeZone, date);
  const todayName = DAYS[now.dayIndex];
  const holiday = holidays.find((h) => h.confirmed && h.date === now.isoDate);
  const today = holiday ?? hours.find((h) => h.day === todayName);

  if (today?.open && today.close) {
    const o = toMin(today.open);
    const c = toMin(today.close);
    if (now.minutes >= o && now.minutes < c) {
      const left = c - now.minutes;
      return {
        open: true,
        label: left <= 30 ? "Closing soon" : "Open now",
        detail: `Until ${formatTime(today.close)} today`,
        todayName,
        holiday: holiday?.label,
      };
    }
    if (now.minutes < o) {
      return { open: false, label: "Closed", detail: `Opens today at ${formatTime(today.open)}`, todayName, holiday: holiday?.label };
    }
  }

  // find next opening day
  for (let i = 1; i <= 7; i++) {
    const name = DAYS[(now.dayIndex + i) % 7];
    const d = hours.find((h) => h.day === name);
    if (d?.open) {
      const when = i === 1 ? "tomorrow" : name;
      return { open: false, label: "Closed", detail: `Opens ${when} at ${formatTime(d.open)}`, todayName, holiday: holiday?.label };
    }
  }
  return { open: false, label: "Closed", detail: "", todayName };
}

/** Group consecutive days with the same hours: "Monday–Saturday: 11 AM–8 PM" */
export function groupHours(hours: DayHours[]) {
  const groups: { days: string; text: string }[] = [];
  let start = 0;
  for (let i = 1; i <= hours.length; i++) {
    const a = hours[start];
    const b = hours[i];
    if (!b || b.open !== a.open || b.close !== a.close) {
      const end = hours[i - 1];
      const days = start === i - 1 ? a.day : `${a.day}–${end.day}`;
      const text = a.open && a.close ? `${formatTime(a.open)}–${formatTime(a.close)}` : "Closed";
      groups.push({ days, text });
      start = i;
    }
  }
  return groups;
}

import { useEffect, useState } from 'react';

const fmtH = (h: number) => (h > 12 ? h - 12 : h) + (h >= 12 ? ' PM' : ' AM');

/** Posted dispatch hours, in Florida (America/New_York) local time. */
const OPEN: Record<string, [number, number]> = {
  Mon: [7, 18],
  Tue: [7, 18],
  Wed: [7, 18],
  Thu: [7, 18],
  Fri: [7, 18],
  Sat: [8, 16],
};

export function openStatus(now = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);
    const get = (t: string) => parts.find((p) => p.type === t)!.value;
    const wd = get('weekday');
    const t = (+get('hour') % 24) + +get('minute') / 60;
    const day = OPEN[wd];
    if (day && t >= day[0] && t < day[1]) return 'Dispatch open now, until ' + fmtH(day[1]);
    if (wd === 'Sun') return 'Sunday by appointment. Call or text';
    if (day && t < day[0]) return 'Opens today at ' + fmtH(day[0]);
    return 'Closed now. Opens ' + (wd === 'Fri' ? 'Saturday 8 AM' : wd === 'Sat' ? 'Monday 7 AM' : 'tomorrow 7 AM');
  } catch {
    return 'Mon–Fri 7–6, Sat 8–4';
  }
}

/** Open/closed label that refreshes every minute. */
export function useOpenStatus(): string {
  const [status, setStatus] = useState(() => openStatus());
  useEffect(() => {
    const id = window.setInterval(() => setStatus(openStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

import type { Cardio, Recovery } from '../db/types';
import { addDays, daysBetween, trainingWeekStart } from './dates';

export function inRecovery(r: Recovery | undefined, day: string): boolean {
  return !!r?.enabled && day >= r.start && (!r.end || day <= r.end);
}

/** Recovery mode is on and starts later (e.g. surgery date set ahead). */
export function recoveryUpcoming(r: Recovery | undefined, day: string): boolean {
  return !!r?.enabled && day < r.start;
}

/** Day 1 is the start date. */
export function recoveryDay(r: Recovery, day: string): number {
  return daysBetween(r.start, day) + 1;
}

export interface RecoveryDay {
  day: string;
  minutes: number;
}

export interface RecoverySummary {
  days: RecoveryDay[];
  daysWalked: number;
  totalMinutes: number;
  longest: number;
  /** Average minutes on days with a walk */
  average: number;
  weeks: { start: string; minutes: number; walks: number }[];
}

/** Walking minutes per day from `start` to `today` (any walk or treadmill counts). */
export function summarizeRecovery(cardio: Pick<Cardio, 'day' | 'minutes'>[], start: string, today: string, dow?: number): RecoverySummary {
  const n = Math.max(0, daysBetween(start, today) + 1);
  const byDay = new Map<string, number>();
  for (const c of cardio) if (c.day >= start && c.day <= today) byDay.set(c.day, (byDay.get(c.day) ?? 0) + c.minutes);
  const days = Array.from({ length: n }, (_, i) => {
    const day = addDays(start, i);
    return { day, minutes: byDay.get(day) ?? 0 };
  });
  const walked = days.filter((d) => d.minutes > 0);
  const totalMinutes = walked.reduce((s, d) => s + d.minutes, 0);
  const weeks = new Map<string, { start: string; minutes: number; walks: number }>();
  for (const d of days) {
    const ws = trainingWeekStart(d.day, dow);
    const w = weeks.get(ws) ?? { start: ws, minutes: 0, walks: 0 };
    w.minutes += d.minutes;
    if (d.minutes > 0) w.walks++;
    weeks.set(ws, w);
  }
  return {
    days,
    daysWalked: walked.length,
    totalMinutes,
    longest: Math.max(0, ...walked.map((d) => d.minutes)),
    average: walked.length ? Math.round(totalMinutes / walked.length) : 0,
    weeks: [...weeks.values()],
  };
}

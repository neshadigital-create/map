import type { Cardio, PainLog, Recovery } from '../db/types';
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
  /** 0-10 when logged */
  pain?: number;
}

export interface RecoverySummary {
  days: RecoveryDay[];
  daysWalked: number;
  totalMinutes: number;
  longest: number;
  /** Average minutes on days with a walk */
  average: number;
  /** Average pain over logged days, one decimal */
  avgPain: number | null;
  /** Pain on the most recent logged day */
  lastPain: number | null;
  weeks: { start: string; minutes: number; walks: number; avgPain: number | null }[];
}

/** Walking minutes per day from `start` to `today` (any walk or treadmill counts). */
export function summarizeRecovery(
  cardio: Pick<Cardio, 'day' | 'minutes'>[],
  start: string,
  today: string,
  dow?: number,
  pain: Pick<PainLog, 'day' | 'level'>[] = [],
): RecoverySummary {
  const painByDay = new Map(pain.filter((p) => p.day >= start && p.day <= today).map((p) => [p.day, p.level]));
  const n = Math.max(0, daysBetween(start, today) + 1);
  const byDay = new Map<string, number>();
  for (const c of cardio) if (c.day >= start && c.day <= today) byDay.set(c.day, (byDay.get(c.day) ?? 0) + c.minutes);
  const days = Array.from({ length: n }, (_, i) => {
    const day = addDays(start, i);
    return { day, minutes: byDay.get(day) ?? 0, pain: painByDay.get(day) };
  });
  const walked = days.filter((d) => d.minutes > 0);
  const totalMinutes = walked.reduce((s, d) => s + d.minutes, 0);
  const avg = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);
  const weekPain = new Map<string, number[]>();
  const weeks = new Map<string, { start: string; minutes: number; walks: number; avgPain: number | null }>();
  for (const d of days) {
    const ws = trainingWeekStart(d.day, dow);
    const w = weeks.get(ws) ?? { start: ws, minutes: 0, walks: 0, avgPain: null };
    w.minutes += d.minutes;
    if (d.minutes > 0) w.walks++;
    if (d.pain !== undefined) weekPain.set(ws, [...(weekPain.get(ws) ?? []), d.pain]);
    weeks.set(ws, w);
  }
  for (const w of weeks.values()) w.avgPain = avg(weekPain.get(w.start) ?? []);
  const painDays = days.filter((d) => d.pain !== undefined);
  return {
    days,
    daysWalked: walked.length,
    totalMinutes,
    longest: Math.max(0, ...walked.map((d) => d.minutes)),
    average: walked.length ? Math.round(totalMinutes / walked.length) : 0,
    avgPain: avg(painDays.map((d) => d.pain!)),
    lastPain: painDays.length ? painDays[painDays.length - 1].pain! : null,
    weeks: [...weeks.values()],
  };
}

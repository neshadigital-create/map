import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db';
import type { Recovery } from '../../db/types';
import { fmtShortDate } from '../../lib/dates';
import { summarizeRecovery } from '../../lib/recovery';
import { useSettings } from '../../db/hooks';
import { useT } from '../../lib/i18n';
import { useUI } from '../../store/ui';
import { Card } from '../../components/ui';
import { painColor } from './RecoveryCard';

/** Walking since the start of recovery: daily bars, a few totals, and week by week. */
export function RecoveryProgress({ recovery, today }: { recovery: Recovery; today: string }) {
  const t = useT();
  const lang = useUI((s) => s.lang);
  const dow = useSettings().trainingWeekStartsOn ?? 0;
  const last = recovery.end && recovery.end < today ? recovery.end : today;
  const cardio = useLiveQuery(() => db.cardio.where('day').between(recovery.start, last, true, true).toArray(), [recovery.start, last]) ?? [];
  const pain = useLiveQuery(() => db.pain.where('day').between(recovery.start, last, true, true).toArray(), [recovery.start, last]) ?? [];
  const s = useMemo(() => summarizeRecovery(cardio, recovery.start, last, dow, pain), [cardio, pain, recovery.start, last, dow]);
  const shown = s.days.slice(-28);
  const peak = Math.max(20, ...shown.map((d) => d.minutes));

  return (
    <Card className="anim-rise p-5">
      <div className="mb-4 flex items-baseline justify-between">
        <div className="text-[17px] font-semibold">{t('Recovery walks')}</div>
        <div className="text-[12px] text-ink-3">{shown.length < s.days.length ? t('last 4 weeks') : t('since {d}', { d: fmtShortDate(recovery.start, lang) })}</div>
      </div>

      <div className="mb-5 grid grid-cols-4 gap-2">
        {[
          [t('Days walked'), `${s.daysWalked}`, `/${s.days.length}`],
          [t('Total'), `${s.totalMinutes}`, 'min'],
          [t('Longest'), `${s.longest}`, 'min'],
          [t('Average'), `${s.average}`, 'min'],
        ].map(([label, value, unit]) => (
          <div key={label} className="tile p-2.5">
            <div>
              <span className="numeral text-[24px]">{value}</span>
              <span className="text-[11px] text-ink-3">{unit}</span>
            </div>
            <div className="mt-1 text-[11px] leading-tight text-ink-3">{label}</div>
          </div>
        ))}
      </div>

      {s.days.length === 0 ? (
        <div className="py-6 text-center text-[13px] text-ink-3">{t('Your walks will show here from {d}.', { d: fmtShortDate(recovery.start, lang) })}</div>
      ) : (
        <>
          <div className="flex h-28 items-end gap-[3px]" role="img" aria-label={t('Minutes walked per day')}>
            {shown.map((d) => (
              <div key={d.day} className="flex h-full flex-1 flex-col justify-end" title={`${fmtShortDate(d.day, lang)}: ${d.minutes} min`}>
                <div
                  className={`w-full rounded-t-[4px] ${d.minutes ? (d.day === today ? 'bg-fat' : 'bg-accent') : 'bg-track'}`}
                  style={{ height: d.minutes ? `${Math.max(6, (d.minutes / peak) * 100)}%` : '3px', transition: 'height 500ms var(--ease-out-soft)' }}
                />
              </div>
            ))}
          </div>
          {s.avgPain !== null && (
            <>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-[13px] font-semibold">{t('Pain')}</span>
                <span className="text-[12px] text-ink-3">
                  {t('latest {n}/10', { n: s.lastPain ?? 0 })} · {t('average {n}', { n: s.avgPain })}
                </span>
              </div>
              <div className="mt-1.5 flex h-10 items-end gap-[3px]" role="img" aria-label={t('Pain level per day')}>
                {shown.map((d) => (
                  <div key={d.day} className="flex h-full flex-1 flex-col justify-end" title={d.pain === undefined ? fmtShortDate(d.day, lang) : `${fmtShortDate(d.day, lang)}: ${d.pain}/10`}>
                    {d.pain === undefined ? (
                      <div className="mx-auto size-1 rounded-full bg-line-strong" />
                    ) : (
                      <div className="w-full rounded-t-[3px]" style={{ height: `${Math.max(10, d.pain * 10)}%`, background: painColor(d.pain) }} />
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="mt-1.5 flex justify-between text-[11px] text-ink-3">
            <span>{fmtShortDate(shown[0].day, lang)}</span>
            <span>{t('today')}</span>
          </div>

          <div className="mt-4 border-t border-line pt-2">
            {s.weeks.map((w, i) => (
              <div key={w.start} className="flex items-center justify-between border-b border-line py-2.5 text-[14px] last:border-b-0">
                <span className="text-ink-2">
                  {t('Week {n}', { n: i + 1 })} <span className="text-[12px] text-ink-3">· {fmtShortDate(w.start, lang)}</span>
                </span>
                <span className="tabular-nums">
                  <b className="font-semibold">{w.minutes}</b> min · {w.walks} {t(w.walks === 1 ? 'walk' : 'walks')}
                  {w.avgPain !== null && <span className="text-ink-3"> · {t('pain {n}', { n: w.avgPain })}</span>}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}

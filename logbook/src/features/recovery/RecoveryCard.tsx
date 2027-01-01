import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db';
import type { Recovery } from '../../db/types';
import { setPain, setWalkCheckin } from '../../db/actions';
import { addDays, fmtShortDate } from '../../lib/dates';
import { recoveryDay } from '../../lib/recovery';
import { useT } from '../../lib/i18n';
import { useUI } from '../../store/ui';
import { haptic } from '../../lib/haptics';
import { Stepper } from '../../components/ui';
import { Icon } from '../../components/Icon';

const CHIPS = [5, 10, 15, 20, 30, 45];

/**
 * Recovery check-in: tick "I walked" and say for how long. Saves as you go.
 * Can also fill in yesterday, in case I forgot.
 */
export function RecoveryCard({ recovery, today }: { recovery: Recovery; today: string }) {
  const t = useT();
  const lang = useUI((s) => s.lang);
  const [day, setDay] = useState(today);
  useEffect(() => setDay(today), [today]);
  const canYesterday = addDays(today, -1) >= recovery.start;

  const checkin = useLiveQuery(async () => (await db.cardio.where('day').equals(day).toArray()).find((c) => c.checkin) ?? null, [day]);
  const lastMinutes = useLiveQuery(async () => {
    const rows = (await db.cardio.orderBy('day').reverse().limit(20).toArray()).filter((c) => c.checkin);
    return rows[0]?.minutes;
  }, []);
  const pain = useLiveQuery(async () => (await db.pain.get(day))?.level ?? null, [day]);
  const [note, setNote] = useState('');
  useEffect(() => setNote(checkin?.note ?? ''), [checkin?.id, checkin?.note]);

  const walked = !!checkin;
  const minutes = checkin?.minutes ?? lastMinutes ?? 15;
  const save = (m: number | null, n = note) => setWalkCheckin(day, m, n);

  return (
    <div className="peach anim-rise p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="text-[13px] text-peach-ink">
            {t('Recovery')} · {t('since {d}', { d: fmtShortDate(recovery.start, lang) })}
          </div>
          <div className="display mt-1 text-[34px]">{t('Day {n}', { n: recoveryDay(recovery, today) })}</div>
          <div className="mt-0.5 text-[13px] text-ink-2">{t('Gym on hold. Gentle walks count.')}</div>
        </div>
        {canYesterday && (
          <div className="flex shrink-0 rounded-xl bg-white/60 p-1 text-[12px] font-semibold dark:bg-black/20">
            {[today, addDays(today, -1)].map((d) => (
              <button
                key={d}
                onClick={() => {
                  haptic();
                  setDay(d);
                }}
                className={`tap rounded-lg px-2.5 py-1.5 ${day === d ? 'bg-card text-ink shadow-sm' : 'text-ink-2'}`}
              >
                {d === today ? t('Today') : t('Yesterday')}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        role="checkbox"
        aria-checked={walked}
        onClick={() => {
          haptic(walked ? 'tap' : 'success');
          save(walked ? null : minutes);
        }}
        className={`tap flex min-h-16 w-full items-center gap-4 rounded-2xl px-4 text-left transition-colors duration-200 ${walked ? 'bg-accent text-on-accent' : 'bg-card'}`}
      >
        <span className={`grid size-9 shrink-0 place-items-center rounded-xl border-2 ${walked ? 'border-white/80 bg-white/20' : 'border-line-strong'}`}>
          {walked && <Icon name="check" size={22} strokeWidth={2.4} />}
        </span>
        <span className="flex-1">
          <span className="block text-[17px] font-semibold">{day === today ? t('I walked today') : t('I walked yesterday')}</span>
          {walked && <span className="block text-[13px] opacity-90">{t('{n} min', { n: minutes })}</span>}
        </span>
      </button>

      <PainScale day={day} today={today} value={pain ?? null} />

      {walked && (
        <div className="anim-rise mt-4 space-y-4">
          <div className="rounded-2xl bg-card p-4">
            <div className="mb-3 text-center text-[13px] text-ink-3">{t('How long?')}</div>
            <Stepper value={minutes} onChange={(m) => save(Math.max(1, Math.round(m)))} step={5} min={1} max={600} unit="min" decimals={0} />
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {CHIPS.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    haptic();
                    save(c);
                  }}
                  className={`tap min-h-10 rounded-full border px-3.5 text-[13px] tabular-nums ${c === minutes ? 'border-accent bg-accent-soft font-semibold text-ink' : 'border-line text-ink-2'}`}
                >
                  {c} min
                </button>
              ))}
            </div>
          </div>
          <input
            className="field !bg-card"
            value={note}
            placeholder={t('How do you feel? (optional)')}
            onChange={(e) => setNote(e.target.value)}
            onBlur={() => note !== (checkin?.note ?? '') && save(minutes, note)}
          />
        </div>
      )}
    </div>
  );
}

/** Colour for a pain level: calm olive when low, warmer orange as it rises. */
export function painColor(level: number): string {
  if (level <= 3) return 'var(--color-accent)';
  if (level <= 6) return 'var(--color-fat)';
  return 'var(--color-peach-ink)';
}

/** 0-10 pain scale. Tap the chosen number again to clear it. Logged even without a walk. */
function PainScale({ day, today, value }: { day: string; today: string; value: number | null }) {
  const t = useT();
  return (
    <div className="mt-4 rounded-2xl bg-card p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[15px] font-semibold">{day === today ? t('Pain today') : t('Pain yesterday')}</span>
        <span className="text-[13px] text-ink-3">{value === null ? t('not logged') : `${value}/10`}</span>
      </div>
      <div className="grid grid-cols-11 gap-1" role="radiogroup" aria-label={t('Pain level')}>
        {Array.from({ length: 11 }, (_, n) => {
          const on = value === n;
          return (
            <button
              key={n}
              role="radio"
              aria-checked={on}
              aria-label={`${n}/10`}
              onClick={() => {
                haptic();
                setPain(day, on ? null : n);
              }}
              className={`tap h-11 rounded-lg text-[14px] font-semibold tabular-nums transition-colors duration-200 ${on ? 'text-white' : 'bg-raised text-ink-2'}`}
              style={on ? { background: painColor(n) } : undefined}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-ink-3">
        <span>{t('No pain')}</span>
        <span>{t('Worst')}</span>
      </div>
    </div>
  );
}

import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { inRecovery, recoveryDay, recoveryUpcoming, summarizeRecovery } from '../src/lib/recovery';
import { db } from '../src/db';
import { setWalkCheckin } from '../src/db/actions';

const r = { enabled: true, start: '2027-01-11' };

describe('recovery mode', () => {
  it('knows when it applies', () => {
    expect(inRecovery(r, '2027-01-10')).toBe(false);
    expect(recoveryUpcoming(r, '2027-01-10')).toBe(true);
    expect(inRecovery(r, '2027-01-11')).toBe(true);
    expect(inRecovery(r, '2027-03-01')).toBe(true); // open-ended
    expect(inRecovery({ ...r, end: '2027-02-11' }, '2027-02-12')).toBe(false);
    expect(inRecovery({ ...r, enabled: false }, '2027-01-12')).toBe(false);
    expect(recoveryDay(r, '2027-01-11')).toBe(1);
    expect(recoveryDay(r, '2027-01-20')).toBe(10);
  });

  it('summarises walking since the start', () => {
    const s = summarizeRecovery(
      [
        { day: '2027-01-05', minutes: 60 }, // before surgery: ignored
        { day: '2027-01-12', minutes: 5 },
        { day: '2027-01-14', minutes: 10 },
        { day: '2027-01-14', minutes: 5 },
        { day: '2027-01-18', minutes: 20 },
      ],
      '2027-01-11',
      '2027-01-19',
      0,
    );
    expect(s.days).toHaveLength(9);
    expect(s.daysWalked).toBe(3);
    expect(s.totalMinutes).toBe(40);
    expect(s.longest).toBe(20);
    expect(s.average).toBe(13);
    // Sunday weeks: 10-16 Jan, 17-23 Jan
    expect(s.weeks).toEqual([
      { start: '2027-01-10', minutes: 20, walks: 2 },
      { start: '2027-01-17', minutes: 20, walks: 1 },
    ]);
  });

  it('check-in creates, updates and removes one walk per day', async () => {
    await setWalkCheckin('2027-01-12', 10);
    await setWalkCheckin('2027-01-12', 15, 'a bit sore');
    let rows = await db.cardio.where('day').equals('2027-01-12').toArray();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ type: 'walk', minutes: 15, note: 'a bit sore', checkin: true });
    await setWalkCheckin('2027-01-12', null);
    rows = await db.cardio.where('day').equals('2027-01-12').toArray();
    expect(rows).toHaveLength(0);
  });
});

'use client';

import {useSyncExternalStore} from 'react';
import {profile} from '@/app/content/profile';

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
}

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: profile.timeZone,
  hour: '2-digit',
  minute: '2-digit',
});

/** Minutes the given zone is ahead of UTC right now. */
function zoneOffset(timeZone: string, now: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(now);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(
    get('year'),
    get('month') - 1,
    get('day'),
    get('hour'),
    get('minute'),
  );
  return Math.round((asUtc - now.getTime()) / 60_000);
}

function snapshot() {
  const now = new Date();
  // Positive when the visitor's clock is ahead of mine.
  const diff = -now.getTimezoneOffset() - zoneOffset(profile.timeZone, now);
  const hours = Math.abs(diff) / 60;
  const amount = `${Number.isInteger(hours) ? hours : hours.toFixed(1)} h`;
  const relation =
    diff === 0
      ? 'same time as you'
      : `${amount} ${diff > 0 ? 'behind' : 'ahead of'} you`;
  return `${clock.format(now)}|${relation}`;
}

/**
 * My current time in Medellín, and how far that is from the visitor.
 * The server renders only the fixed zone label, so hydration always matches.
 */
export function LocalTime({className}: {className?: string}) {
  const value = useSyncExternalStore(subscribe, snapshot, () => null);
  const [time, relation] = value?.split('|') ?? [];

  return (
    <span className={className}>
      {time ? (
        <>
          <time className='tabular-nums'>{time}</time> in {profile.city} (
          {profile.utcOffset}), {relation}
        </>
      ) : (
        <>
          {profile.city} time ({profile.utcOffset})
        </>
      )}
    </span>
  );
}

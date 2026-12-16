'use client';

import {useEffect, useMemo, useRef, useState} from 'react';
import {useInView} from 'framer-motion';
import data from '@/app/content/github-contributions.json';
import {BrandMark} from '@/app/components/site/brand-mark';
import {cn} from '@/app/lib/cn';

type Day = {date: string; count: number; level: number};

const levelClass = [
  'bg-ink/[0.07]',
  'bg-cobalt/30',
  'bg-cobalt/60',
  'bg-cobalt',
  'bg-amber',
];

const number = new Intl.NumberFormat('en-US');
const longDate = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
const monthName = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
});

const asDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

function describe(day: Day) {
  const what =
    day.count === 0
      ? 'No contributions'
      : `${number.format(day.count)} contribution${day.count === 1 ? '' : 's'}`;
  return `${what} on ${longDate.format(asDate(day.date))}`;
}

/** Group days into Sunday-first weeks, the way GitHub lays out its calendar. */
function toWeeks(days: Day[]) {
  const weeks: (Day | null)[][] = [];
  let week: (Day | null)[] = Array(asDate(days[0].date).getUTCDay()).fill(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  return weeks;
}

export function Contributions() {
  const days = data.days as Day[];
  const weeks = useMemo(() => toWeeks(days), [days]);
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, {once: true, amount: 0.35});
  const [hovered, setHovered] = useState<Day | null>(null);

  // On a phone the year is wider than the screen and scrolls sideways.
  // Start at the right-hand edge, where the most recent weeks are.
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  // A month label sits above the first week that starts in that month.
  const monthLabels = weeks.map((week, i) => {
    const first = week.find(Boolean);
    if (!first) return null;
    const month = asDate(first.date).getUTCMonth();
    const previous = weeks[i - 1]?.find(Boolean);
    return !previous || asDate(previous.date).getUTCMonth() !== month
      ? monthName.format(asDate(first.date))
      : null;
  });

  const profile = `https://github.com/${data.user}`;
  const columns = {gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`};

  return (
    <div className='mt-24 md:mt-32'>
      <div className='flex flex-wrap items-end justify-between gap-x-12 gap-y-6'>
        <h3 className='display text-[clamp(2.5rem,6vw,5.5rem)]'>
          A year on GitHub
        </h3>
        <dl className='flex gap-10'>
          <div>
            <dd className='display text-[clamp(2.5rem,5vw,4.5rem)] text-cobalt'>
              {number.format(data.total)}
            </dd>
            <dt className='text-ink/70'>contributions</dt>
          </div>
          <div>
            <dd className='display text-[clamp(2.5rem,5vw,4.5rem)] text-cobalt'>
              {data.activeDays}
            </dd>
            <dt className='text-ink/70'>active days</dt>
          </div>
        </dl>
      </div>

      <div ref={ref} className='mt-8 rounded-3xl bg-paper p-4 sm:p-6 md:p-8'>
        <div ref={scroller} className='overflow-x-auto pb-1'>
        <div className='min-w-[42rem]'>
        <div
          aria-hidden
          className='mb-2 grid gap-[3px] text-xs text-ink/55'
          style={columns}
        >
          {monthLabels.map((label, i) => (
            <span key={i} className='overflow-visible whitespace-nowrap'>
              {label}
            </span>
          ))}
        </div>

        <div
          role='img'
          aria-label={`GitHub contribution calendar: ${number.format(data.total)} contributions on ${data.activeDays} days in the last year.`}
          className='grid gap-[3px]'
          style={columns}
          onMouseLeave={() => setHovered(null)}
        >
          {weeks.map((week, w) => (
            <div
              key={w}
              className={cn(
                'grid gap-[3px] transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] motion-reduce:transition-none',
                shown ? 'opacity-100' : 'translate-y-3 opacity-0',
              )}
              style={{transitionDelay: `${w * 14}ms`}}
            >
              {week.map((day, d) =>
                day ? (
                  <span
                    key={day.date}
                    title={describe(day)}
                    onMouseEnter={() => setHovered(day)}
                    className={cn(
                      'aspect-square rounded-[3px]',
                      levelClass[day.level],
                      hovered?.date === day.date && 'outline-2 outline-ink',
                    )}
                  />
                ) : (
                  <span key={d} className='aspect-square' />
                ),
              )}
            </div>
          ))}
        </div>
        </div>
        </div>

        <div className='mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[0.95rem]'>
          <p className='hidden min-h-[1.5em] text-ink/70 md:block' aria-hidden>
            {hovered ? describe(hovered) : 'Hover a day to see its count.'}
          </p>
          <div className='flex flex-wrap items-center gap-x-6 gap-y-2'>
            <span className='flex items-center gap-1.5 text-ink/60' aria-hidden>
              Less
              {levelClass.map((c) => (
                <span key={c} className={cn('h-3 w-3 rounded-[3px]', c)} />
              ))}
              More
            </span>
            <a
              href={profile}
              target='_blank'
              rel='noreferrer'
              className='group inline-flex items-center gap-2 font-semibold'
            >
              <BrandMark name='github' tone='current' className='h-5 w-5' />
              <span className='link-underline pb-0.5'>github.com/{data.user}</span>
            </a>
          </div>
        </div>
      </div>
      <p className='mt-3 text-sm text-ink/55'>
        The contribution calendar from my public GitHub profile. Updated{' '}
        {longDate.format(asDate(data.fetchedAt))}.
      </p>
    </div>
  );
}

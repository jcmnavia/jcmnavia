'use client';

import {useEffect, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {profile} from '@/app/content/profile';
import {stages} from '@/app/content/loop';
import {LocalTime} from '@/app/components/site/local-time';
import {cn} from '@/app/lib/cn';
import {usePrefersReducedMotion} from '@/app/lib/use-prefers-reduced-motion';

const STEP_MS = 2400;
const EASE = [0.16, 1, 0.3, 1] as const;

/** One headline line that rises out of a mask on page load. */
function Line({children, delay}: {children: React.ReactNode; delay: number}) {
  return (
    <span className='block overflow-hidden pb-[0.2em] -mb-[0.2em]'>
      <motion.span
        className='block'
        initial={{y: '130%'}}
        animate={{y: 0}}
        transition={{duration: 1, delay, ease: EASE}}
      >
        {children}
      </motion.span>
    </span>
  );
}

const stationPosition = [
  'left-1/2 top-[9%] -translate-x-1/2',
  'right-[8%] top-1/2 -translate-y-1/2',
  'left-1/2 bottom-[9%] -translate-x-1/2',
  'left-[8%] top-1/2 -translate-y-1/2',
];

function LoopRing({tick, index}: {tick: number; index: number}) {
  const stage = stages[index];
  return (
    <div className='relative aspect-square w-full'>
      <svg viewBox='0 0 400 400' className='absolute inset-0 h-full w-full'>
        <motion.circle
          cx='200'
          cy='200'
          r='184'
          fill='none'
          stroke='currentColor'
          strokeOpacity='0.35'
          strokeWidth='1.5'
          initial={{pathLength: 0}}
          animate={{pathLength: 1}}
          transition={{duration: 1.6, delay: 0.3, ease: EASE}}
        />
      </svg>

      {/* The marker makes one quarter turn per stage and never turns back. */}
      <motion.div
        className='absolute inset-0'
        initial={{rotate: -90, opacity: 0}}
        animate={{rotate: tick * 90, opacity: 1}}
        transition={{
          rotate: {type: 'spring', stiffness: 60, damping: 16},
          opacity: {delay: 1.2, duration: 0.4},
        }}
      >
        <svg viewBox='0 0 400 400' className='h-full w-full'>
          <path
            d='M 16 200 A 184 184 0 0 1 200 16'
            fill='none'
            stroke='var(--color-amber)'
            strokeWidth='5'
            strokeLinecap='round'
          />
          <circle cx='200' cy='16' r='12' fill='var(--color-amber)' />
        </svg>
      </motion.div>

      {stages.map((s, i) => (
        <span
          key={s.id}
          className={cn(
            'absolute font-display text-[clamp(1.1rem,2vw,1.75rem)] font-extrabold transition-opacity duration-500',
            stationPosition[i],
            i === index ? 'opacity-100' : 'opacity-40',
          )}
        >
          {s.name}
        </span>
      ))}

      <div className='absolute inset-0 grid place-items-center'>
        <div className='text-center' aria-live='off'>
          <div className='relative h-[1.1em] overflow-hidden font-display text-[clamp(1.5rem,2.7vw,2.6rem)] font-black leading-none'>
            <AnimatePresence mode='popLayout' initial={false}>
              <motion.span
                key={stage.id}
                className='block whitespace-nowrap'
                initial={{y: '100%'}}
                animate={{y: 0}}
                exit={{y: '-100%'}}
                transition={{duration: 0.6, ease: EASE}}
              >
                {stage.status}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className='mt-2 text-sm text-paper/70'>
            Stage {index + 1} of {stages.length}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const reduce = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), STEP_MS);
    return () => clearInterval(id);
  }, [reduce]);

  // With reduced motion the headline rests on "build" and nothing cycles.
  const index = reduce ? 1 : tick % stages.length;
  const stage = stages[index];

  // The hero stays put and recedes while the next section slides over it.
  const {scrollY} = useScroll();
  const scale = useTransform(scrollY, [0, 900], [1, 0.93]);
  const opacity = useTransform(scrollY, [0, 900], [1, 0.35]);

  return (
    <section
      id='top'
      className='relative overflow-hidden bg-cobalt text-paper md:sticky md:top-0'
    >
      <motion.div
        style={{scale, opacity}}
        className='shell grid min-h-svh origin-top items-center gap-x-12 gap-y-10 pb-16 pt-28 md:grid-cols-[1.3fr_1fr] md:pt-24'
      >
        <div>
          <h1 className='display text-[clamp(3.75rem,17.5vw,8rem)] whitespace-nowrap md:text-[clamp(4.5rem,8.7vw,10.5rem)]'>
            <span className='sr-only'>
              I plan, build, review and ship with agents in the loop.
            </span>
            <span aria-hidden>
              <Line delay={0.1}>
                <span className='flex gap-[0.22em]'>
                  <span>I</span>
                  <span className='relative inline-block overflow-hidden pb-[0.2em] -mb-[0.2em]'>
                    <AnimatePresence mode='popLayout' initial={false}>
                      <motion.span
                        key={stage.id}
                        className='block'
                        initial={{y: '130%'}}
                        animate={{y: 0}}
                        exit={{y: '-130%'}}
                        transition={{duration: 0.7, ease: EASE}}
                      >
                        {stage.verb}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>
              </Line>
              <Line delay={0.2}>with agents</Line>
              <Line delay={0.3}>in the loop.</Line>
            </span>
          </h1>

          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.9, ease: EASE}}
          >
            <p className='mt-8 max-w-[34rem] text-lg leading-relaxed text-paper/85 md:text-xl'>
              <strong className='font-semibold text-paper'>
                {profile.name}.
              </strong>{' '}
              {profile.summary}
            </p>
            <div className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-4'>
              <a
                href='#loop'
                className='rounded-full bg-amber px-6 py-3 font-semibold text-ink transition-transform duration-300 ease-[var(--ease-out-expo)] hover:scale-[1.04] active:scale-[0.98]'
              >
                See how I work
              </a>
              <a
                href={profile.cvPath}
                download
                className='link-underline pb-1 font-semibold'
              >
                Download CV
              </a>
            </div>
            <p className='mt-8 flex items-center gap-3 text-sm text-paper/75'>
              <span className='status-dot h-2 w-2 shrink-0 rounded-full bg-amber' />
              <LocalTime />
            </p>
          </motion.div>
        </div>

        <div className='mx-auto w-[min(80vw,24rem)] md:w-full md:max-w-[38rem]'>
          <LoopRing tick={reduce ? 1 : tick} index={index} />
        </div>
      </motion.div>
    </section>
  );
}

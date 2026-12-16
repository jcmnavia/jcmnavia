'use client';

import {useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {agents, stages, type LineKind, type Stage} from '@/app/content/loop';
import {BrandMark} from '@/app/components/site/brand-mark';
import {cn} from '@/app/lib/cn';
import {smoothScrollTo} from '@/app/lib/smooth-scroll';
import {usePrefersReducedMotion} from '@/app/lib/use-prefers-reduced-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const lineStyle: Record<LineKind, string> = {
  heading: 'font-semibold text-paper',
  context: 'text-paper/55',
  add: 'bg-added/10 text-added',
  remove: 'bg-removed/10 text-removed',
  ok: 'text-amber',
  note: 'text-paper/85',
};

/** One segment of the bar across the top of the workbench window. */
function Segment({progress, i}: {progress: MotionValue<number>; i: number}) {
  const scaleX = useTransform(progress, (p) =>
    Math.max(0, Math.min(1, p * stages.length - i)),
  );
  return (
    <span className='h-1 flex-1 overflow-hidden rounded-full bg-paper/15'>
      <motion.span
        className='block h-full origin-left bg-amber'
        style={{scaleX}}
      />
    </span>
  );
}

function Workbench({
  stage,
  progress,
  animated,
}: {
  stage: Stage;
  progress?: MotionValue<number>;
  animated: boolean;
}) {
  return (
    <figure className='min-h-0'>
      <div className='overflow-hidden rounded-2xl border border-paper/10 bg-ink-soft shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]'>
        {progress && (
          <div className='flex gap-1.5 px-5 pt-4' aria-hidden>
            {stages.map((s, i) => (
              <Segment key={s.id} progress={progress} i={i} />
            ))}
          </div>
        )}
        <div className='flex items-center justify-between gap-4 border-b border-paper/10 px-5 py-3 text-sm'>
          <span className='whitespace-nowrap font-mono text-paper'>
            {stage.file}
          </span>
          <span className='flex items-center gap-2 text-right text-[0.8rem] leading-snug text-paper/70 sm:text-sm'>
            {stage.agentMark ? (
              <BrandMark name={stage.agentMark} className='h-4 w-auto' />
            ) : (
              <span className='status-dot h-2 w-2 rounded-full bg-amber' />
            )}
            {stage.agent}
          </span>
        </div>
        <div className='min-h-[17.5rem] p-5 font-mono text-[0.78rem] leading-7 sm:text-[0.9rem] md:min-h-[21rem] md:p-7 md:text-[0.95rem] md:leading-8'>
          <AnimatePresence mode='wait' initial={false}>
            <motion.ul
              key={stage.id}
              initial={animated ? 'hidden' : false}
              animate='shown'
              exit={animated ? 'gone' : undefined}
              variants={{
                hidden: {},
                shown: {transition: {staggerChildren: 0.06}},
                gone: {opacity: 0, transition: {duration: 0.15}},
              }}
            >
              {stage.lines.map((line, i) => (
                <motion.li
                  key={i}
                  className={cn(
                    '-mx-2 rounded px-2 whitespace-pre-wrap',
                    lineStyle[line.kind],
                  )}
                  variants={{
                    hidden: {opacity: 0, x: -12},
                    shown: {
                      opacity: 1,
                      x: 0,
                      transition: {duration: 0.4, ease: EASE},
                    },
                  }}
                >
                  {line.text}
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
      <figcaption className='mt-3 text-sm text-paper/50'>
        An illustration of what each stage produces, not production code.
      </figcaption>
    </figure>
  );
}

function Intro() {
  return (
    <div className='shell grid items-end gap-x-14 gap-y-12 pb-10 pt-24 md:grid-cols-[7fr_5fr] md:pb-4 md:pt-36'>
      <div>
        <h2 className='display max-w-[14ch] text-[clamp(3rem,9vw,8.5rem)]'>
          How a change gets made
        </h2>
        <p className='mt-6 max-w-[38rem] text-lg text-paper/75 md:text-xl'>
          AI is part of how I engineer, from the first line of the spec to the
          production trace. Four stages, and the last one feeds the first.
        </p>
      </div>

      <div>
        <p className='text-paper/60'>The agents in my loop</p>
        <motion.ul
          className='mt-4 grid grid-cols-2 gap-3'
          initial='hidden'
          whileInView='shown'
          viewport={{once: true, amount: 0.4}}
          transition={{staggerChildren: 0.08}}
        >
          {agents.map((agent, i) => (
            <motion.li
              key={agent.name}
              className='flex items-center gap-4 rounded-2xl border border-paper/10 bg-ink-soft p-4'
              variants={{
                hidden: {opacity: 0, scale: 0.85},
                shown: {
                  opacity: 1,
                  scale: 1,
                  transition: {type: 'spring', stiffness: 220, damping: 18},
                },
              }}
            >
              <span
                className='agent-float grid h-12 w-12 shrink-0 place-items-center'
                style={{animationDelay: `${i * -1.1}s`}}
              >
                <BrandMark
                  name={agent.mark}
                  className={agent.mark === 'clawd' ? 'w-12' : 'h-10 w-10'}
                />
              </span>
              <span>
                <span className='block font-semibold leading-tight'>
                  {agent.name}
                </span>
                <span className='block text-sm text-paper/55'>
                  {agent.maker}
                </span>
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}

/** Reduced-motion version: the four stages, laid out in order. */
function StaticLoop() {
  return (
    <ol className='shell grid gap-16 pb-28 pt-8'>
      {stages.map((stage, i) => (
        <li
          key={stage.id}
          className='grid items-start gap-8 md:grid-cols-[5fr_7fr]'
        >
          <div>
            <p className='display text-5xl'>
              {i + 1}. {stage.name}
            </p>
            <h3 className='mt-4 text-xl font-semibold'>{stage.title}</h3>
            <p className='mt-2 max-w-[32rem] text-paper/75'>{stage.body}</p>
          </div>
          <Workbench stage={stage} animated={false} />
        </li>
      ))}
    </ol>
  );
}

export function Loop() {
  const reduce = usePrefersReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: track,
    offset: ['start start', 'end end'],
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(stages.length - 1, Math.floor(p * stages.length)));
  });

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    smoothScrollTo(() => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = el.offsetHeight - window.innerHeight;
      return top + ((i + 0.4) / stages.length) * span;
    });
  };

  const stage = stages[active];

  return (
    <section id='loop' className='sheet bg-ink text-paper'>
      <Intro />

      {reduce ? (
        <StaticLoop />
      ) : (
        <div ref={track} className='relative h-[420vh]'>
          <div className='sticky top-0 flex h-svh items-center overflow-hidden'>
            <div className='shell grid max-h-full items-center gap-6 py-20 md:grid-cols-[5fr_7fr] md:gap-14'>
              {/* Desktop: the four stages as a list, the active one opened. */}
              <ol className='relative hidden pl-8 md:block'>
                <span
                  aria-hidden
                  className='absolute bottom-2 left-0 top-2 w-0.5 bg-paper/15'
                >
                  <motion.span
                    className='block h-full w-full origin-top bg-amber'
                    style={{scaleY: scrollYProgress}}
                  />
                </span>
                {stages.map((s, i) => (
                  <li key={s.id} className='py-2'>
                    <button
                      type='button'
                      onClick={() => goTo(i)}
                      aria-current={i === active ? 'step' : undefined}
                      className={cn(
                        'display flex items-baseline gap-4 text-left text-[clamp(2.5rem,4.6vw,4.5rem)] transition-opacity duration-500',
                        i === active ? 'opacity-100' : 'opacity-30 hover:opacity-60',
                      )}
                    >
                      <span className='w-[0.6em] text-[0.5em] tabular-nums'>
                        {i + 1}
                      </span>
                      {s.name}
                    </button>
                    <AnimatePresence initial={false}>
                      {i === active && (
                        <motion.div
                          className='overflow-hidden'
                          initial={{height: 0, opacity: 0}}
                          animate={{height: 'auto', opacity: 1}}
                          exit={{height: 0, opacity: 0}}
                          transition={{duration: 0.5, ease: EASE}}
                        >
                          <h3 className='pt-3 text-xl font-semibold'>
                            {s.title}
                          </h3>
                          <p className='max-w-[30rem] pb-4 pt-2 text-paper/75'>
                            {s.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ol>

              {/* Mobile: stage names in a row, the active text below. */}
              <div className='md:hidden'>
                <ol className='flex gap-5'>
                  {stages.map((s, i) => (
                    <li key={s.id}>
                      <button
                        type='button'
                        onClick={() => goTo(i)}
                        aria-current={i === active ? 'step' : undefined}
                        className={cn(
                          'display text-3xl transition-opacity duration-500',
                          i === active ? 'opacity-100' : 'opacity-30',
                        )}
                      >
                        {s.name}
                      </button>
                    </li>
                  ))}
                </ol>
                <div className='mt-3 min-h-[9.5rem]'>
                  <AnimatePresence mode='wait' initial={false}>
                    <motion.div
                      key={stage.id}
                      initial={{opacity: 0, y: 10}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -10}}
                      transition={{duration: 0.25}}
                    >
                      <h3 className='font-semibold'>{stage.title}</h3>
                      <p className='mt-1 text-[0.95rem] leading-snug text-paper/75'>
                        {stage.body}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <Workbench stage={stage} progress={scrollYProgress} animated />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

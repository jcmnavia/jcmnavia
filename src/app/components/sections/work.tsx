'use client';

import {useState} from 'react';
import Image from 'next/image';
import {AnimatePresence, motion} from 'framer-motion';
import jobs from '@/app/content/jobs';
import {profile} from '@/app/content/profile';
import {MaskHeading} from '@/app/components/site/mask-heading';
import {Contributions} from '@/app/components/sections/contributions';
import {cn} from '@/app/lib/cn';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Work() {
  const [open, setOpen] = useState<string | null>(jobs[0].id);

  return (
    <section id='work' className='sheet bg-fog text-ink'>
      <div className='shell py-24 md:py-36'>
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <MaskHeading
            lines={['Where I’ve', 'done it']}
            className='text-[clamp(3rem,9vw,8.5rem)]'
          />
          <p className='max-w-[26rem] text-lg text-ink/70'>
            Two roles right now, side by side: co-founder engineer at Ciarem AI
            and engineer at Treble.ai.{' '}
            <a
              href={profile.cvPath}
              download
              className='link-underline pb-0.5 font-semibold text-cobalt'
            >
              Download the full CV
            </a>
          </p>
        </div>

        <ul className='mt-14 border-t border-ink/20'>
          {jobs.map((job) => {
            const isOpen = open === job.id;
            return (
              <li key={job.id} className='border-b border-ink/20'>
                <h3>
                  <button
                    type='button'
                    aria-expanded={isOpen}
                    aria-controls={`job-${job.id}`}
                    onClick={() => setOpen(isOpen ? null : job.id)}
                    className='group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)_auto] md:py-8'
                  >
                    <span className='display flex flex-wrap items-baseline gap-x-4 text-[clamp(2.25rem,5.2vw,4.75rem)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2'>
                      {job.company}
                      {job.current && (
                        <span className='flex items-center gap-2 font-sans text-sm font-semibold tracking-normal text-cobalt'>
                          <span className='status-dot h-2 w-2 rounded-full bg-cobalt' />
                          Now
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        'row-span-3 self-center text-4xl font-light leading-none transition-transform duration-500 ease-[var(--ease-out-expo)] md:order-last md:row-span-1',
                        isOpen && 'rotate-45',
                      )}
                    >
                      +
                    </span>
                    <span className='font-semibold'>
                      {job.role}
                      {job.note && (
                        <span className='block font-normal text-ink/60'>
                          {job.note}
                        </span>
                      )}
                    </span>
                    <span className='text-ink/60'>{job.dates}</span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`job-${job.id}`}
                      className='overflow-hidden'
                      initial={{height: 0, opacity: 0}}
                      animate={{height: 'auto', opacity: 1}}
                      exit={{height: 0, opacity: 0}}
                      transition={{duration: 0.55, ease: EASE}}
                    >
                      <div className='grid gap-8 pb-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'>
                        <div className='flex flex-col items-start gap-5'>
                          {job.logo && (
                            <Image
                              src={job.logo}
                              alt=''
                              width={72}
                              height={72}
                              className='h-16 w-16 rounded-xl bg-paper object-contain p-2'
                            />
                          )}
                          <ul className='flex flex-wrap gap-2'>
                            {job.tags.map((t) => (
                              <li
                                key={t}
                                className='rounded-full border border-ink/20 px-3 py-1 text-sm'
                              >
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <ul className='max-w-[44rem] space-y-3 text-lg text-ink/80'>
                          {job.points.map((p) => (
                            <li key={p} className='flex gap-4'>
                              <span
                                aria-hidden
                                className='mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt'
                              />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <Contributions />
      </div>
    </section>
  );
}

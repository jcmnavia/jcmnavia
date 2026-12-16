'use client';

import {useRef} from 'react';
import {motion, useScroll, useTransform} from 'framer-motion';
import Image from 'next/image';
import {inProgress, meta, platforms, stack} from '@/app/content/systems';
import {BrandMark} from '@/app/components/site/brand-mark';
import {cn} from '@/app/lib/cn';

function Band({
  words,
  outlined,
  x,
}: {
  words: string[];
  outlined?: boolean;
  x: ReturnType<typeof useTransform<number, string>>;
}) {
  return (
    <motion.p
      aria-hidden
      style={{x}}
      className={cn(
        'display flex w-max items-center gap-[0.35em] whitespace-nowrap text-[clamp(4rem,13vw,13rem)]',
        outlined &&
          'text-transparent [-webkit-text-stroke:2px_var(--color-paper)]',
      )}
    >
      {words.map((w) => (
        <span key={w} className='flex items-center gap-[0.35em]'>
          {w}
          <span className='h-[0.14em] w-[0.14em] rounded-full bg-amber' />
        </span>
      ))}
    </motion.p>
  );
}

export function Stack() {
  const ref = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // The bands move with the scroll, not with the clock.
  const left = useTransform(scrollYProgress, [0, 1], ['2%', '-38%']);
  const right = useTransform(scrollYProgress, [0, 1], ['-38%', '2%']);

  const [frontend, mobile, backend, cloud, ai] = stack;

  return (
    <section
      id='stack'
      ref={ref}
      className='sheet overflow-hidden bg-cobalt text-paper'
    >
      <div className='pt-20 md:pt-28'>
        <Band words={[...frontend.items, ...mobile.items, ...backend.items]} x={left} />
        <Band words={[...ai.items, ...cloud.items]} outlined x={right} />
      </div>

      <div className='shell pb-24 pt-16 md:pb-36 md:pt-24'>
        <h2 className='display max-w-[12ch] text-[clamp(3rem,9vw,8.5rem)]'>
          The whole stack
        </h2>
        <p className='mt-6 max-w-[36rem] text-lg text-paper/80 md:text-xl'>
          Front end, back end, cloud and AI. I can take a feature from the
          first screen to the production deploy.
        </p>

        <div className='mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-5'>
          {stack.map((group) => (
            <div key={group.name} className='border-t border-paper/30 pt-5'>
              <h3 className='display text-4xl text-amber'>{group.name}</h3>
              <ul className='mt-5 grid grid-cols-2 gap-x-6 gap-y-2 leading-snug sm:grid-cols-1 sm:gap-y-1.5 sm:text-lg'>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className='display mt-24 text-[clamp(2.5rem,6vw,5.5rem)] md:mt-32'>
          Platforms I build on
        </h3>
        <div className='mt-8 grid gap-4 lg:grid-cols-[7fr_5fr]'>
          <motion.article
            className='grid items-center gap-6 rounded-3xl bg-paper p-6 text-ink sm:grid-cols-[auto_1fr] md:p-8'
            initial={{opacity: 0, y: 32}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
          >
            <motion.div
              initial={{rotate: -14, scale: 0.8}}
              whileInView={{rotate: 0, scale: 1}}
              viewport={{once: true, amount: 0.3}}
              transition={{type: 'spring', stiffness: 120, damping: 12, delay: 0.15}}
            >
              <a
                href={meta.verifyUrl}
                target='_blank'
                rel='noreferrer'
                className='block rounded-2xl transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-105'
              >
                <Image
                  src={meta.badge}
                  alt={`${meta.badgeAlt}. Verify on Credly.`}
                  width={400}
                  height={400}
                  className='h-36 w-36 md:h-44 md:w-44'
                />
              </a>
            </motion.div>
            <div>
              <p className='flex items-center gap-2 font-semibold text-ink/70'>
                <BrandMark name='meta' className='h-5 w-5' />
                Meta
              </p>
              <h4 className='display mt-2 text-4xl md:text-5xl'>{meta.title}</h4>
              <p className='mt-3 max-w-[34rem] text-ink/75'>{meta.body}</p>
              <p className='mt-3 text-[0.95rem] text-ink/60'>
                {meta.credential}.{' '}
                <a
                  href={meta.verifyUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='link-underline pb-0.5 font-semibold text-cobalt'
                >
                  Verify on Credly
                </a>
              </p>
              <ul className='mt-5 flex flex-wrap gap-2'>
                {meta.apis.map((api) => (
                  <li
                    key={api.name}
                    className='flex items-center gap-2 rounded-full bg-fog px-3.5 py-1.5 text-[0.95rem] font-medium'
                  >
                    <BrandMark name={api.mark} className='h-4 w-4' />
                    {api.name}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-1'>
            {platforms.map((platform, i) => (
              <motion.article
                key={platform.name}
                className='flex items-start gap-5 rounded-3xl bg-ink p-6 md:p-8'
                initial={{opacity: 0, y: 32}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.3}}
                transition={{
                  duration: 0.8,
                  delay: 0.1 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <BrandMark
                  name={platform.mark}
                  className='mt-1 h-11 w-11 shrink-0'
                />
                <div>
                  <h4 className='display text-3xl md:text-4xl'>
                    {platform.name} {platform.title.toLowerCase()}
                  </h4>
                  <p className='mt-2 text-paper/75'>{platform.body}</p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Not earned yet, and drawn that way: faded badge, dashed frame. */}
          <motion.article
            className='grid items-center gap-6 rounded-3xl border-2 border-dashed border-paper/40 p-6 sm:grid-cols-[auto_1fr] md:p-8 lg:col-span-2'
            initial={{opacity: 0, y: 32}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
          >
            <Image
              src={inProgress.badge}
              alt={inProgress.badgeAlt}
              width={300}
              height={300}
              className='h-28 w-28 opacity-60 grayscale-[0.55] md:h-36 md:w-36'
            />
            <div>
              <p className='flex flex-wrap items-center gap-x-4 gap-y-2'>
                <span className='flex items-center gap-2 font-semibold text-paper/80'>
                  <BrandMark name='claude' className='h-5 w-5' />
                  {inProgress.issuer}
                </span>
                <span className='flex items-center gap-2 rounded-full bg-amber px-3 py-1 text-sm font-semibold text-ink'>
                  <span className='status-dot h-2 w-2 rounded-full bg-ink' />
                  {inProgress.status}
                </span>
              </p>
              <h4 className='display mt-3 text-4xl md:text-5xl'>
                {inProgress.title}, {inProgress.level}
              </h4>
              <p className='mt-3 max-w-[40rem] text-paper/80'>
                {inProgress.body}
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

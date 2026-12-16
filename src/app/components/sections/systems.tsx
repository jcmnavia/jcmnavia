'use client';

import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {layers} from '@/app/content/systems';
import {MaskHeading} from '@/app/components/site/mask-heading';
import {cn} from '@/app/lib/cn';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Systems() {
  const [selected, setSelected] = useState(0);
  const layer = layers[selected];

  return (
    <section id='systems' className='sheet bg-paper text-ink'>
      <div className='shell py-24 md:py-36'>
        <MaskHeading
          lines={['What I build', 'with AI']}
          className='text-[clamp(3rem,9vw,8.5rem)]'
        />
        <p className='mt-6 max-w-[38rem] text-lg text-ink/70 md:text-xl'>
          A request crosses five layers in an AI product. I work on all of
          them, from the screen to the evals. Pick a layer to see what I do
          there.
        </p>

        <div className='relative mt-14 md:mt-20'>
          {/* The line a request travels along, with a pulse riding it. */}
          <div
            aria-hidden
            className='absolute inset-x-0 top-1/2 hidden h-px bg-ink/20 md:block'
          >
            <span className='pulse-travel absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber' />
          </div>

          <ol className='relative grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-5'>
            {layers.map((l, i) => {
              const on = i === selected;
              return (
                <li key={l.id} className='last:col-span-2 md:last:col-span-1'>
                  <button
                    type='button'
                    aria-pressed={on}
                    onClick={() => setSelected(i)}
                    className={cn(
                      'relative block w-full rounded-2xl border border-ink/15 bg-paper px-5 py-5 text-left transition-colors duration-300 md:py-7',
                      on ? 'text-paper' : 'hover:border-ink/50',
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId='layer-highlight'
                        className='absolute -inset-px rounded-2xl bg-cobalt'
                        transition={{type: 'spring', stiffness: 260, damping: 30}}
                      />
                    )}
                    <span className='relative block text-sm opacity-70'>
                      {l.side}
                    </span>
                    <span className='display relative mt-1 block text-[clamp(1.9rem,3.2vw,3rem)]'>
                      {l.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className='mt-10 min-h-[19rem] border-t border-ink/15 pt-10 md:min-h-[15rem]'>
          <AnimatePresence mode='wait' initial={false}>
            <motion.div
              key={layer.id}
              className='grid gap-8 md:grid-cols-[1.25fr_1fr] md:gap-16'
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -12, transition: {duration: 0.15}}}
              transition={{duration: 0.45, ease: EASE}}
            >
              <div>
                <h3 className='display text-[clamp(2rem,4vw,3.75rem)]'>
                  {layer.title}
                </h3>
                <p className='mt-4 max-w-[36rem] text-lg text-ink/75'>
                  {layer.body}
                </p>
              </div>
              <div>
                <p className='text-sm text-ink/60'>What I use here</p>
                <ul className='mt-3 flex flex-wrap gap-2'>
                  {layer.tools.map((t) => (
                    <li
                      key={t}
                      className='rounded-full bg-fog px-4 py-1.5 font-medium'
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

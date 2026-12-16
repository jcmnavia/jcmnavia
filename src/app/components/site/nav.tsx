'use client';

import {useEffect, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import {profile} from '@/app/content/profile';
import {cn} from '@/app/lib/cn';

const links = [
  {href: '#loop', label: 'How I work'},
  {href: '#systems', label: 'AI systems'},
  {href: '#work', label: 'Experience'},
  {href: '#stack', label: 'Stack'},
  {href: '#about', label: 'About'},
];

export function Nav() {
  const {scrollY, scrollYProgress} = useScroll();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // The bar steps aside while reading down and returns on the way up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - previous) < 4) return;
    setHidden(y > previous && y > 240);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden
        className='fixed inset-x-0 top-0 z-50 h-1 origin-left bg-amber'
        style={{scaleX: scrollYProgress}}
      />

      {/* Difference blending keeps the bar legible over every section colour. */}
      <header
        className={cn(
          'pointer-events-none fixed inset-x-0 top-0 z-40 text-white mix-blend-difference transition-transform duration-500 ease-[var(--ease-out-expo)] focus-within:translate-y-0',
          hidden && '-translate-y-full',
        )}
      >
        <div className='shell flex h-16 items-center justify-between md:h-20'>
          <a
            href='#top'
            className='pointer-events-auto font-display text-2xl font-extrabold tracking-wide'
          >
            {profile.shortName}
          </a>

          <nav
            aria-label='Sections'
            className='pointer-events-auto hidden items-center gap-7 text-[0.95rem] font-medium lg:flex'
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} className='link-underline pb-1'>
                {l.label}
              </a>
            ))}
            <a
              href='#contact'
              className='rounded-full border border-white px-4 py-1.5 transition-colors duration-300 hover:bg-white hover:text-black'
            >
              Get in touch
            </a>
          </nav>

          <button
            type='button'
            className='pointer-events-auto rounded-full border border-white px-4 py-1.5 text-sm font-medium lg:hidden'
            aria-expanded={open}
            aria-controls='mobile-menu'
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id='mobile-menu'
            role='dialog'
            aria-modal='true'
            aria-label='Menu'
            className='fixed inset-0 z-[60] flex flex-col bg-cobalt text-paper lg:hidden'
            initial={{clipPath: 'inset(0 0 100% 0)'}}
            animate={{clipPath: 'inset(0 0 0% 0)'}}
            exit={{clipPath: 'inset(0 0 100% 0)'}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          >
            <div className='shell flex h-16 items-center justify-end'>
              <button
                type='button'
                autoFocus
                className='rounded-full border border-paper px-4 py-1.5 text-sm font-medium'
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
            <nav
              aria-label='Sections'
              className='shell flex flex-1 flex-col justify-center gap-2 pb-16'
            >
              {[...links, {href: '#contact', label: 'Get in touch'}].map(
                (l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className='display text-6xl'
                    initial={{y: 40, opacity: 0}}
                    animate={{y: 0, opacity: 1}}
                    transition={{
                      delay: 0.15 + i * 0.05,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {l.label}
                  </motion.a>
                ),
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

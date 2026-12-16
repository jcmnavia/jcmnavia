'use client';

import {motion} from 'framer-motion';
import {cn} from '@/app/lib/cn';

/**
 * Section headline whose lines rise out of a mask the first time they
 * scroll into view. Same move as the hero, so the page has one signature.
 */
export function MaskHeading({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  return (
    <motion.h2
      className={cn('display', className)}
      initial='hidden'
      whileInView='shown'
      viewport={{once: true, amount: 0.6}}
      transition={{staggerChildren: 0.09}}
    >
      <span className='sr-only'>{lines.join(' ')}</span>
      {lines.map((line) => (
        <span
          key={line}
          aria-hidden
          className='block overflow-hidden pb-[0.2em] -mb-[0.2em]'
        >
          <motion.span
            className='block'
            variants={{
              hidden: {y: '130%'},
              shown: {
                y: 0,
                transition: {duration: 0.9, ease: [0.16, 1, 0.3, 1]},
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
